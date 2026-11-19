import hero from "@/assets/hero-resort.jpg";
import contracting from "@/assets/service-contracting.jpg";
import poolsPtr from "@/assets/photography/pool-resort-1600.webp.asset.json";
import landscape from "@/assets/service-landscape.jpg";
import sports from "@/assets/service-sports.jpg";
import industrial from "@/assets/project-industrial.jpg";
import institutional from "@/assets/project-institutional.jpg";
import villa from "@/assets/project-villa.jpg";
import aerial from "@/assets/hero-aerial.jpg";
import material from "@/assets/material-detail.jpg";
import sportsNightPtr from "@/assets/photography/sports-2-1600.webp.asset.json";
import sportsClubPtr from "@/assets/photography/sports-4-1600.webp.asset.json";
import sportsPadelPtr from "@/assets/photography/sports-3-1600.webp.asset.json";
import hockeyPtr from "@/assets/photography/hockey-pitch.webp.asset.json";

/** All images are illustrative placeholders until real PITCO photography is supplied. */
export const images = { hero, contracting, pools: poolsPtr.url, landscape, sports, industrial, institutional, villa, aerial, material, sportsNight: sportsNightPtr.url, sportsClub: sportsClubPtr.url, sportsPadel: sportsPadelPtr.url, hockey: hockeyPtr.url };
export type ImageKey = keyof typeof images;
