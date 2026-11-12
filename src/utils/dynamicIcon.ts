import { AppSettings } from '../types';

export const DIGITEK_LOGO_URL = '/pwa-512x512.png';

/**
 * Dynamically updates document favicon, apple-touch-icon, and Web App Manifest
 * to match the official DigiTek application identity (independent of company letterhead logo).
 */
export function updateDynamicAppIdentity(_settings?: AppSettings): void {
  // 1. Update Document Title & Meta Tags
  document.title = 'DigiTek - Digitalisasi Gaji & Pekerjaan Teknisi';

  const metaAppName = document.querySelector<HTMLMetaElement>("meta[name='application-name']");
  if (metaAppName) metaAppName.content = 'DigiTek';

  const metaAppleTitle = document.querySelector<HTMLMetaElement>("meta[name='apple-mobile-web-app-title']");
  if (metaAppleTitle) metaAppleTitle.content = 'DigiTek';

  const activeIconSrc = DIGITEK_LOGO_URL;

  // 2. Update Favicon & Apple Touch Icons
  const iconRels = [
    { rel: 'icon', type: 'image/png' },
    { rel: 'shortcut icon', type: 'image/png' },
    { rel: 'apple-touch-icon', type: '' },
    { rel: 'apple-touch-icon-precomposed', type: '' }
  ];

  iconRels.forEach(({ rel, type }) => {
    let link = document.querySelector<HTMLLinkElement>(`link[rel='${rel}']`);
    if (!link) {
      link = document.createElement('link');
      link.rel = rel;
      if (type) link.type = type;
      document.head.appendChild(link);
    }
    link.href = activeIconSrc;
  });

  // 3. Keep Web App Manifest pointing to the official /manifest.json (never blob URL)
  let manifestLink = document.querySelector<HTMLLinkElement>("link[rel='manifest']");
  if (!manifestLink) {
    manifestLink = document.createElement('link');
    manifestLink.rel = 'manifest';
    document.head.appendChild(manifestLink);
  }
  if (manifestLink.href !== `${window.location.origin}/manifest.json`) {
    manifestLink.href = '/manifest.json';
  }
}
