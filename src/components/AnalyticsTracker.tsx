/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
// import ReactGA from "react-ga4";

// Initialize Google Analytics if ID exists
// const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
// if (GA_MEASUREMENT_ID) {
//   ReactGA.initialize(GA_MEASUREMENT_ID);
// }

function TrackerContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Google Analytics Pageview
    // if (GA_MEASUREMENT_ID) {
    //   const url =
    //     pathname +
    //     (searchParams?.toString() ? `?${searchParams.toString()}` : "");
    //   ReactGA.send({ hitType: "pageview", page: url });
    // }

    // Facebook Pixel Pageview logic can be added here
    if (typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "PageView");
    }
  }, [pathname, searchParams]);

  return null;
}

export default function AnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <TrackerContent />
    </Suspense>
  );
}
