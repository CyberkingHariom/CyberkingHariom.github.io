'use client';

import React from 'react';
import { SiteConfigProvider } from './siteConfig';

export default function Providers({ children }: { children: React.ReactNode }) {
  return <SiteConfigProvider>{children}</SiteConfigProvider>;
}
