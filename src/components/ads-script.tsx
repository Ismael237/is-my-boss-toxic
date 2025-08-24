"use client";
import Script from 'next/script';

export function AdsScript() {
  const client = process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT;
  if (!client) return null;
  return (
    <Script
      id="adsbygoogle-init"
      strategy="afterInteractive"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
    />
  );
}
