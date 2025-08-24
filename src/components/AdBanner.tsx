"use client";
import { useEffect, useRef } from 'react';

// Non-intrusive AdSense banner. Requires NEXT_PUBLIC_GOOGLE_ADS_CLIENT and data-ad-slot envs.
export function AdBanner({ slot, className = "my-6" }: { slot?: string; className?: string }) {
  const ref = useRef<HTMLModElement | null>(null);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    // @ts-expect-error adsbygoogle global
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }, []);

  const client = process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT;
  if (!client) {
    // No blocking: render a subtle placeholder
    return <div className={`${className} text-center text-sm text-muted-foreground`} aria-hidden>Ad placeholder</div>;
  }

  return (
    <div className={className}>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot ?? process.env.NEXT_PUBLIC_GOOGLE_ADS_SLOT ?? ''}
        data-ad-format="auto"
        data-full-width-responsive="true"
        ref={(el) => {
          ref.current = el as unknown as HTMLModElement;
        }}
      />
    </div>
  );
}
