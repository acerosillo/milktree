import type { SVGProps } from 'react';

export function OnlyFansIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="8.5" cy="12" r="5" />
      <circle cx="8.5" cy="12" r="1.5" />
      <path d="M16 17V7h5" />
      <path d="M16 12h4" />
    </svg>
  );
}
