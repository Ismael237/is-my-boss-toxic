"use client";
import { useEffect, useState } from 'react';
import { Button } from './ui/button';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  function acceptAll() {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  }
  function rejectAll() {
    localStorage.setItem('cookie-consent', 'rejected');
    setVisible(false);
  }

  if (!visible) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-xl w-[95%] rounded-lg border bg-background p-4 shadow-lg">
      <p className="text-sm mb-3">
        We use cookies for analytics and ads. You can change your choice later in your browser.
      </p>
      <div className="flex gap-2 justify-end">
        <Button variant="outline" onClick={rejectAll}>Reject</Button>
        <Button onClick={acceptAll}>Accept</Button>
      </div>
    </div>
  );
}
