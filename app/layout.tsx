import { AcrClient } from './acr-client';
import Script from 'next/script';
import './globals.css';
import "./field-design.css";
import type { Metadata } from 'next';

import "./site-chrome-fixes.css";
import "./typography.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://outsourcingsmallbusinesses.com'),
  title: {
    default: 'Filipino Talent for Small Businesses',
    template: '%s | Outsourcing Small Businesses',
  },
  description: 'Plan a Filipino support role around the recurring admin, customer support, operations, and reporting work inside your small business.',
  openGraph: {
    title: 'Filipino talent for small businesses',
    description: 'Turn recurring work into a clear role for Filipino talent.',
    url: 'https://outsourcingsmallbusinesses.com',
    siteName: 'Outsourcing Small Businesses',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><div id="main-content">{children}</div><AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'outsourcing-small-businesses',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
  <Script
    id="databull-analytics"
    src="https://databull.stealthagents.us/js/script.js"
    data-website-id="dc_0x7ufemk7hgz5m"
    data-domain="outsourcingsmallbusinesses.com"
    strategy="afterInteractive"
  /><PostCoverAssets /></body></html>;
}

import PostCoverAssets from "./PostCoverAssets";
