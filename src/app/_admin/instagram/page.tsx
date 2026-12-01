"use client";

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Instagram, CheckCircle2, AlertCircle, RefreshCw, KeyRound, ExternalLink, Play, Eye } from 'lucide-react';
import { SITE, FEATURED_VIDEOS, type VideoItem } from '@/lib/site';

function AdminInstagramContent() {
  const searchParams = useSearchParams();
  const [testAppId, setTestAppId] = useState('');
  const [testAppSecret, setTestAppSecret] = useState('');
  const [testReelUrl, setTestReelUrl] = useState('https://www.instagram.com/reel/DVI_g2CCEvs/');
  const [testingOEmbed, setTestingOEmbed] = useState(false);
  const [oembedResult, setOembedResult] = useState<any>(null);

  const [testToken, setTestToken] = useState('');
  const [testingToken, setTestingToken] = useState(false);
  const [tokenResult, setTokenResult] = useState<any>(null);

  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Load any saved testing credentials from localStorage
  useEffect(() => {
    try {
      const savedAppId = localStorage.getItem('fb_app_id');
      const savedAppSecret = localStorage.getItem('fb_app_secret');
      const savedToken = localStorage.getItem('ig_access_token');
      if (savedAppId) setTestAppId(savedAppId);
      if (savedAppSecret) setTestAppSecret(savedAppSecret);
      if (savedToken) setTestToken(savedToken);
    } catch (e) {}
  }, []);

  const handleTestOEmbed = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testAppId.trim() || !testAppSecret.trim()) {
      setStatusMessage({ type: 'error', text: 'Please enter both your Facebook App ID and App Secret' });
      return;
    }
    setTestingOEmbed(true);
    setOembedResult(null);
    setStatusMessage(null);

    try {
      localStorage.setItem('fb_app_id', testAppId.trim());
      localStorage.setItem('fb_app_secret', testAppSecret.trim());

      const url = `https://graph.facebook.com/v19.0/instagram_oembed?url=${encodeURIComponent(
        testReelUrl.trim()
      )}&access_token=${testAppId.trim()}|${testAppSecret.trim()}&omitscript=true`;

      const res = await fetch(url);
      const data = await res.json();

      if (res.ok && data) {
        setOembedResult(data);
        setStatusMessage({
          type: 'success',
          text: `Connection verified! Meta validated your App ID & Secret and returned metadata for @${data.author_name || SITE.instagramHandle}.`,
        });
      } else {
        throw new Error(data.error?.message || 'Meta API returned an error');
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: `oEmbed verification failed: ${err.message}. Make sure the oEmbed product is added in your Meta App Dashboard.`,
      });
    } finally {
      setTestingOEmbed(false);
    }
  };

  const handleTestToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testToken.trim()) return;
    setTestingToken(true);
    setTokenResult(null);
    setStatusMessage(null);

    try {
      localStorage.setItem('ig_access_token', testToken.trim());
      const res = await fetch(
        `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp&access_token=${testToken.trim()}`
      );
      const data = await res.json();

      if (res.ok && data?.data) {
        setTokenResult(data.data);
        setStatusMessage({
          type: 'success',
          text: `Success! Access token is valid. Found ${data.data.length} media items.`,
        });
      } else {
        throw new Error(data.error?.message || 'Failed to query Instagram Graph API');
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: `Token test failed: ${err.message}`,
      });
    } finally {
      setTestingToken(false);
    }
  };

  return (
    <div className="container max-w-4xl space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6">
        <div>
          <p className="text-[11px] font-headline uppercase tracking-[0.3em] text-accent mb-1">Integration Setup</p>
          <h1 className="font-display text-3xl md:text-4xl">Instagram & Facebook Connect</h1>
        </div>
      </div>

      {statusMessage && (
        <Alert variant={statusMessage.type === 'error' ? 'destructive' : 'default'} className="rounded-none border-accent">
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-accent" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          <AlertTitle>{statusMessage.type === 'success' ? 'Verified' : 'Notice'}</AlertTitle>
          <AlertDescription className="text-xs sm:text-sm">{statusMessage.text}</AlertDescription>
        </Alert>
      )}

      {/* Instructions Card */}
      <Card className="rounded-none border shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-full bg-accent/10 text-accent">
              <Instagram className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-xl">Adding your Facebook App Credentials</CardTitle>
              <CardDescription>
                Connecting account: <span className="font-semibold text-foreground">@{SITE.instagramHandle}</span>
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3 text-sm text-foreground/80 leading-relaxed">
            <p>
              To connect your Facebook App ID and App Secret to the website, add them to your <code className="bg-muted px-2 py-0.5 font-mono text-xs text-foreground">.env.local</code> file in the project root:
            </p>
            <div className="bg-muted/80 p-4 border font-mono text-xs space-y-1 text-foreground select-all">
              <p>FACEBOOK_APP_ID="your_facebook_app_id_here"</p>
              <p>FACEBOOK_APP_SECRET="your_facebook_app_secret_here"</p>
              <p>INSTAGRAM_ACCOUNT_ID="your_instagram_account_id" <span className="text-muted-foreground"># optional</span></p>
              <p>INSTAGRAM_ACCESS_TOKEN="your_token" <span className="text-muted-foreground"># optional for live feed</span></p>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-headline text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-accent" /> Test Meta App Token & oEmbed
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Enter your App ID and Secret below to test whether Meta verifies them and can pull data for your reels:
            </p>

            <form onSubmit={handleTestOEmbed} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="appId" className="text-xs uppercase font-headline">Facebook App ID</Label>
                  <Input
                    id="appId"
                    placeholder="e.g. 123456789012345"
                    value={testAppId}
                    onChange={(e) => setTestAppId(e.target.value)}
                    className="rounded-none mt-1 font-mono text-xs"
                  />
                </div>
                <div>
                  <Label htmlFor="appSecret" className="text-xs uppercase font-headline">Facebook App Secret</Label>
                  <Input
                    id="appSecret"
                    type="password"
                    placeholder="e.g. a1b2c3d4..."
                    value={testAppSecret}
                    onChange={(e) => setTestAppSecret(e.target.value)}
                    className="rounded-none mt-1 font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="reelUrl" className="text-xs uppercase font-headline">Instagram Reel URL to Test</Label>
                <Input
                  id="reelUrl"
                  placeholder="https://www.instagram.com/reel/DVI_g2CCEvs/"
                  value={testReelUrl}
                  onChange={(e) => setTestReelUrl(e.target.value)}
                  className="rounded-none mt-1 text-xs"
                />
              </div>

              <Button
                type="submit"
                disabled={testingOEmbed || !testAppId.trim() || !testAppSecret.trim()}
                className="rounded-none bg-accent hover:bg-accent/90 text-accent-foreground font-headline uppercase tracking-wider text-xs h-11 px-6"
              >
                {testingOEmbed ? 'Verifying with Meta...' : 'Verify App Credentials'}
              </Button>
            </form>

            {oembedResult && (
              <div className="mt-6 p-4 border bg-card space-y-3">
                <p className="text-xs font-headline uppercase tracking-wider text-accent flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Meta oEmbed Response Verified
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-4 items-start">
                  {oembedResult.thumbnail_url && (
                    <img
                      src={oembedResult.thumbnail_url}
                      alt={oembedResult.title || 'Reel Thumbnail'}
                      className="w-full aspect-[9/16] object-cover border"
                    />
                  )}
                  <div className="text-xs space-y-2">
                    <p><strong>Author:</strong> @{oembedResult.author_name}</p>
                    <p><strong>Title / Caption:</strong> {oembedResult.title || '(No caption)'}</p>
                    <p><strong>Provider:</strong> {oembedResult.provider_name}</p>
                    <a
                      href={oembedResult.author_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline flex items-center gap-1 mt-2"
                    >
                      View Profile on Instagram <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Currently Configured Videos */}
      <Card className="rounded-none border shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Featured Videos On Website</CardTitle>
              <CardDescription>
                These videos are currently linked in <code className="text-xs font-mono">src/lib/site.ts</code>
              </CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/#videos" className="text-xs uppercase font-headline tracking-wider flex items-center gap-1.5">
                View on Home <ExternalLink className="h-3 w-3" />
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FEATURED_VIDEOS.map((v, i) => (
              <div key={v.id || i} className="group relative aspect-video border bg-black overflow-hidden">
                {v.poster ? (
                  <img src={v.poster} alt={v.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <Play className="h-8 w-8" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-3 text-white">
                  <p className="text-xs font-display line-clamp-1">{v.title}</p>
                  {v.instagramUrl && (
                    <a
                      href={v.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-accent hover:underline flex items-center gap-1 mt-0.5 truncate"
                    >
                      <Instagram className="h-3 w-3 shrink-0" />
                      <span className="truncate">{v.instagramUrl.replace('https://www.instagram.com/', '')}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminInstagramPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 py-16 bg-background">
        <Suspense fallback={<div className="container py-12 text-center text-sm">Loading setup...</div>}>
          <AdminInstagramContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
