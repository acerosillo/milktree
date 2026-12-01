import fs from 'fs';
import path from 'path';
import { FEATURED_VIDEOS, VideoItem, SITE } from '@/lib/site';

const DATA_DIR = path.join(process.cwd(), '.data');
const TOKEN_FILE = path.join(DATA_DIR, 'instagram-auth.json');

export type StoredInstagramAuth = {
  accessToken: string;
  tokenType?: string;
  expiresAt?: number; // epoch ms
  instagramAccountId?: string;
  username?: string;
  connectedAt?: string;
  loginType?: 'facebook' | 'instagram';
};

/**
 * Get stored token info from .data/instagram-auth.json or process.env
 */
export function getStoredAuth(): StoredInstagramAuth | null {
  // 1. Check local secure file
  try {
    if (fs.existsSync(TOKEN_FILE)) {
      const data = JSON.parse(fs.readFileSync(TOKEN_FILE, 'utf-8'));
      if (data && data.accessToken) {
        return data as StoredInstagramAuth;
      }
    }
  } catch (err) {
    console.error('Error reading instagram auth store:', err);
  }

  // 2. Check environment variables
  if (process.env.INSTAGRAM_ACCESS_TOKEN) {
    return {
      accessToken: process.env.INSTAGRAM_ACCESS_TOKEN,
      instagramAccountId: process.env.INSTAGRAM_ACCOUNT_ID,
      connectedAt: 'env',
    };
  }

  return null;
}

/**
 * Save token info to .data/instagram-auth.json
 */
export function saveStoredAuth(auth: StoredInstagramAuth) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(TOKEN_FILE, JSON.stringify(auth, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing instagram auth store:', err);
  }
}

/**
 * Clear stored auth
 */
export function clearStoredAuth() {
  try {
    if (fs.existsSync(TOKEN_FILE)) {
      fs.unlinkSync(TOKEN_FILE);
    }
  } catch (err) {
    console.error('Error deleting instagram auth store:', err);
  }
}

/**
 * Get Facebook App Credentials from environment
 */
export function getFacebookAppCredentials() {
  return {
    appId: process.env.FACEBOOK_APP_ID || process.env.NEXT_PUBLIC_FACEBOOK_APP_ID || '',
    appSecret: process.env.FACEBOOK_APP_SECRET || '',
  };
}

/**
 * Refresh a long-lived access token if it's near expiration (within 15 days)
 */
export async function refreshLongLivedTokenIfNeeded(auth: StoredInstagramAuth): Promise<StoredInstagramAuth> {
  const { appId, appSecret } = getFacebookAppCredentials();
  if (!auth.accessToken) return auth;

  // If expiresAt is set and within 15 days of expiring (15 * 86400 * 1000 ms)
  const fifteenDaysMs = 15 * 24 * 60 * 60 * 1000;
  const isExpiringSoon = auth.expiresAt ? Date.now() + fifteenDaysMs > auth.expiresAt : false;

  if (isExpiringSoon && appId && appSecret) {
    try {
      if (auth.loginType === 'instagram') {
        const refreshUrl = `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${auth.accessToken}`;
        const res = await fetch(refreshUrl);
        if (res.ok) {
          const data = await res.json();
          auth.accessToken = data.access_token;
          auth.expiresAt = Date.now() + data.expires_in * 1000;
          saveStoredAuth(auth);
        }
      } else {
        const refreshUrl = `https://graph.facebook.com/v19.0/oauth/access_token?grant_type=fb_exchange_token&client_id=${appId}&client_secret=${appSecret}&fb_exchange_token=${auth.accessToken}`;
        const res = await fetch(refreshUrl);
        if (res.ok) {
          const data = await res.json();
          auth.accessToken = data.access_token;
          auth.expiresAt = Date.now() + data.expires_in * 1000;
          saveStoredAuth(auth);
        }
      }
    } catch (err) {
      console.warn('Failed to auto-refresh Instagram token:', err);
    }
  }

  return auth;
}

/**
 * Fetch public metadata & rich embed for an Instagram URL using Meta oEmbed with App Token (appId|appSecret)
 */
export async function fetchInstagramOEmbed(url: string, appId: string, appSecret: string) {
  if (!appId || !appSecret || !url) return null;
  try {
    const oembedUrl = `https://graph.facebook.com/v19.0/instagram_oembed?url=${encodeURIComponent(url)}&access_token=${appId}|${appSecret}&omitscript=true`;
    const res = await fetch(oembedUrl);
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn(`oEmbed fetch failed for ${url}:`, err);
  }
  return null;
}

/**
 * Fetch Instagram Videos from Graph API or fall back gracefully
 */
export async function getInstagramVideos(): Promise<{ videos: VideoItem[]; source: string }> {
  let auth = getStoredAuth();

  if (auth?.accessToken) {
    auth = await refreshLongLivedTokenIfNeeded(auth);
    const token = auth.accessToken;
    const accountId = auth.instagramAccountId || process.env.INSTAGRAM_ACCOUNT_ID;

    // 1. Try Facebook Graph API endpoint with Account ID
    if (accountId) {
      try {
        const apiUrl = `https://graph.facebook.com/v19.0/${accountId}/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp&access_token=${token}`;
        const res = await fetch(apiUrl, { next: { revalidate: 3600 } });
        if (res.ok) {
          const data = await res.json();
          if (data?.data && Array.isArray(data.data)) {
            const videos = data.data
              .filter((item: any) => item.media_type === 'VIDEO')
              .slice(0, 6)
              .map((item: any) => ({
                id: String(item.id),
                title: item.caption ? item.caption.split('\n')[0].slice(0, 60) : 'Instagram Reel',
                src: item.media_url,
                poster: item.thumbnail_url || item.media_url,
                instagramUrl: item.permalink,
                embedUrl: item.permalink ? `${item.permalink.replace(/\/$/, '')}/embed` : undefined,
              }));
            if (videos.length > 0) {
              return { videos, source: 'facebook-graph-api' };
            }
          }
        }
      } catch (err) {
        console.warn('Failed querying Facebook Graph API media with accountId:', err);
      }
    }

    // 2. Try Instagram Basic/Login /me/media endpoint
    try {
      const apiUrl = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp&access_token=${token}`;
      const res = await fetch(apiUrl, { next: { revalidate: 3600 } });
      if (res.ok) {
        const data = await res.json();
        if (data?.data && Array.isArray(data.data)) {
          const videos = data.data
            .filter((item: any) => item.media_type === 'VIDEO')
            .slice(0, 6)
            .map((item: any) => ({
              id: String(item.id),
              title: item.caption ? item.caption.split('\n')[0].slice(0, 60) : 'Instagram Reel',
              src: item.media_url,
              poster: item.thumbnail_url || item.media_url,
              instagramUrl: item.permalink,
              embedUrl: item.permalink ? `${item.permalink.replace(/\/$/, '')}/embed` : undefined,
            }));
          if (videos.length > 0) {
            return { videos, source: 'instagram-graph-api' };
          }
        }
      }
    } catch (err) {
      console.warn('Failed querying Instagram /me/media:', err);
    }
  }

  // 3. If App ID and Secret are available, enhance curated videos using Meta oEmbed
  const { appId, appSecret } = getFacebookAppCredentials();
  if (appId && appSecret) {
    try {
      const enhancedVideos = await Promise.all(
        FEATURED_VIDEOS.map(async (v) => {
          if (v.instagramUrl && (v.instagramUrl.includes('/reel/') || v.instagramUrl.includes('/p/'))) {
            const oembed = await fetchInstagramOEmbed(v.instagramUrl, appId, appSecret);
            if (oembed) {
              return {
                ...v,
                title: oembed.title || v.title,
                poster: oembed.thumbnail_url || v.poster,
                embedUrl: `${v.instagramUrl.replace(/\/$/, '')}/embed`,
              };
            }
          }
          return v;
        })
      );
      return { videos: enhancedVideos, source: 'oembed-enhanced' };
    } catch (err) {
      console.warn('Failed enhancing videos with oEmbed:', err);
    }
  }

  // 4. Default fallback to featured videos
  return { videos: FEATURED_VIDEOS, source: 'curated' };
}

