"use client";

import Script from "next/script";
import { useEffect } from "react";
import { adsId, rememberSource, trackLead } from "@/lib/track";

/**
 * Google Ads tag (only when NEXT_PUBLIC_GOOGLE_ADS_ID is set) and lead counting:
 * every tap on a phone link counts as a call lead. Ads personalization and
 * remarketing are turned off.
 */
export default function AdsTracking() {
  useEffect(() => {
    rememberSource();
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href^='tel:']");
      if (link) trackLead("call");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!adsId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`} strategy="afterInteractive" />
      <Script id="google-ads" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${adsId}',{allow_ad_personalization_signals:false,allow_google_signals:false});`}
      </Script>
    </>
  );
}
