/**
 * One list of the Spicewood and lake-area pages, so every page out there links the same set.
 * Kelly, 2026-12-29: "build the shit out of spicewood and surrounding areas... Lets point a lot of our
 * services over here. Keep san antonio though too."
 *
 * One page per search per town: each page below is the only one aimed at its service in its town.
 * Never say KZ has an office or an address in any of these towns.
 */
export interface PageLink {
  label: string;
  href: string;
}

export const SPICEWOOD_HUB: PageLink = { label: 'Everything KZ does in Spicewood', href: '/service-areas/spicewood/' };

export const SPICEWOOD_PAGES: PageLink[] = [
  { label: 'Home theaters', href: '/home-theater-installation-spicewood-tx/' },
  { label: 'Security cameras', href: '/security-camera-installation-spicewood-tx/' },
  { label: 'Starlink and Wi-Fi', href: '/starlink-installation-spicewood-tx/' },
  { label: 'Smart home control', href: '/smart-home-installation-spicewood-tx/' },
  { label: 'Whole-house and outdoor music', href: '/whole-house-audio-spicewood-tx/' },
];

export const LAKE_THEATER_PAGES: PageLink[] = [
  { label: 'Spicewood', href: '/home-theater-installation-spicewood-tx/' },
  { label: 'Bee Cave', href: '/home-theater-installation-bee-cave-tx/' },
  { label: 'Lakeway', href: '/home-theater-installation-lakeway-tx/' },
  { label: 'Dripping Springs', href: '/home-theater-installation-dripping-springs-tx/' },
  { label: 'Horseshoe Bay & Kingsland', href: '/home-theater-installation-horseshoe-bay-tx/' },
];

/** Every link in the list except the page you are on. */
export const others = (list: PageLink[], href: string): PageLink[] => list.filter((p) => p.href !== href);
