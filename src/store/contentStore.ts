import { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutIntro: string;
  aboutP1: string;
  aboutP2: string;
  aboutImage: string;
  aboutWorkspaceImage: string;
  experienceYears: string;
  projectsDelivered: string;
}

export const defaultContent: SiteContent = {
  heroTitle: "Elevating brands through <span class=\"text-primary italic font-light font-serif\">premium</span> design",
  heroSubtitle: "A multi-disciplinary graphic designer focused on crafting compelling visual identities and digital experiences.",
  aboutTitle: "Design that <span class=\"text-primary italic font-light font-serif\">converts</span>",
  aboutIntro: "Hello, I'm CreativeRintu",
  aboutP1: "With over half a decade in the creative industry, I've partnered with ambitious startups and established enterprises to craft visual identities that aren't just beautiful, but strategically built to communicate core brand messages and drive engagement.",
  aboutP2: "I believe in a collaborative approach where aesthetics meet purpose. Whether it's a sleek minimalist logo or a comprehensive packaging system, every design decision is intentional.",
  aboutImage: "/profile-pic.png",
  aboutWorkspaceImage: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200",
  experienceYears: "5+",
  projectsDelivered: "200"
};

const CONTENT_STORE_KEY = 'site_content_v1';

// Get current value or default
export async function getSiteContent(): Promise<SiteContent> {
  const stored = await get(CONTENT_STORE_KEY);
  if (stored) {
    return { ...defaultContent, ...stored };
  }
  return defaultContent;
}

export async function saveSiteContent(content: Partial<SiteContent>) {
  const current = await getSiteContent();
  const updated = { ...current, ...content };
  await set(CONTENT_STORE_KEY, updated);
  // Dispatch event so hooks update
  window.dispatchEvent(new CustomEvent('site_content_update', { detail: updated }));
}

export function useSiteContent() {
  const [content, setContent] = useState<SiteContent>(defaultContent);

  useEffect(() => {
    getSiteContent().then(setContent);

    const handleUpdate = (e: CustomEvent<SiteContent>) => {
      setContent(e.detail);
    };

    window.addEventListener('site_content_update', handleUpdate as EventListener);
    return () => window.removeEventListener('site_content_update', handleUpdate as EventListener);
  }, []);

  return content;
}
