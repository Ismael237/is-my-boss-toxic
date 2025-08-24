"use client";
import { Share2 } from "lucide-react";
import { Button } from "./ui/button";

type Props = {
  text: string;
  url?: string;
};

export function ShareButton({ text, url }: Props) {
  const share = async () => {
    const shareData = {
      title: "Mon Boss est-il Toxique?",
      text,
      url: url ?? (typeof window !== 'undefined' ? window.location.href : undefined),
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url ?? ''}`.trim());
        alert("Link copied to clipboard");
      }
    } catch {
      // noop
    }
  };

  return (
    <Button onClick={share} aria-label="Share">
      <Share2 className="h-4 w-4 mr-2" /> Share
    </Button>
  );
}
