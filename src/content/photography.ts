import glassSmall from '@/assets/photography/glass-staircase-640.webp.asset.json';
import glassLarge from '@/assets/photography/glass-staircase-1600.webp.asset.json';
import illuminatedSmall from '@/assets/photography/illuminated-staircase-640.webp.asset.json';
import illuminatedLarge from '@/assets/photography/illuminated-staircase-1600.webp.asset.json';
import entranceSmall from '@/assets/photography/planted-entrance-640.webp.asset.json';
import entranceLarge from '@/assets/photography/planted-entrance-1600.webp.asset.json';
import kitchenSmall from '@/assets/photography/kitchen-finishing-640.webp.asset.json';
import kitchenLarge from '@/assets/photography/kitchen-finishing-1600.webp.asset.json';
import facadeSmall from '@/assets/photography/facade-execution-640.webp.asset.json';
import facadeLarge from '@/assets/photography/facade-execution-1600.webp.asset.json';
import structureSmall from '@/assets/photography/staircase-structure-640.webp.asset.json';
import structureLarge from '@/assets/photography/staircase-structure-1600.webp.asset.json';
import stoneSmall from '@/assets/photography/stone-finishing-640.webp.asset.json';
import stoneLarge from '@/assets/photography/stone-finishing-1600.webp.asset.json';
import initialSmall from '@/assets/photography/initial-site-640.webp.asset.json';
import initialLarge from '@/assets/photography/initial-site-1600.webp.asset.json';
import livingSmall from '@/assets/photography/living-staircase-640.webp.asset.json';
import livingLarge from '@/assets/photography/living-staircase-1600.webp.asset.json';
import wardrobeSmall from '@/assets/photography/wardrobe-joinery-640.webp.asset.json';
import wardrobeLarge from '@/assets/photography/wardrobe-joinery-1600.webp.asset.json';
import gardenCornerSmall from '@/assets/photography/garden-corner-640.webp.asset.json';
import gardenCornerLarge from '@/assets/photography/garden-corner-1600.webp.asset.json';
import gardenPathSmall from '@/assets/photography/garden-path-640.webp.asset.json';
import gardenPathLarge from '@/assets/photography/garden-path-1600.webp.asset.json';
import gardenLawnSmall from '@/assets/photography/garden-lawn-640.webp.asset.json';
import gardenLawnLarge from '@/assets/photography/garden-lawn-1600.webp.asset.json';
import poolVillaSmall from '@/assets/photography/pool-villa-640.webp.asset.json';
import poolVillaLarge from '@/assets/photography/pool-villa-1600.webp.asset.json';
import sportsFieldSmall from '@/assets/photography/sports-field-640.webp.asset.json';
import sportsFieldLarge from '@/assets/photography/sports-field-1600.webp.asset.json';

type Bilingual = { ar: string; en: string };
type PhotoAsset = { url: string };
export type WorkPhoto = {
  id: string; source: string; category: 'interior' | 'exterior' | 'execution';
  small: string; large: string; srcSet: string; width: number; height: number;
  caption: Bilingual; alt: Bilingual;
};
function photo(id: string, source: string, category: WorkPhoto['category'], small: PhotoAsset, large: PhotoAsset, width: number, height: number, caption: Bilingual, alt: Bilingual): WorkPhoto {
  return { id, source, category, small: small.url, large: large.url, srcSet: `${small.url} 640w, ${large.url} ${width}w`, width, height, caption, alt };
}
/** Actual client-supplied site photos, not attributed to any unverified project. */
export const workPhotography = {
  initial: photo('initial-site', 'IMG_٢٠٢٤٠٦٠٤_١٥٠٠٥٧.jpg', 'execution', initialSmall, initialLarge, 1200, 1600,
    { ar: 'الموقع قبل التشطيب', en: 'Site before finishing' },
    { ar: 'مساحة داخلية غير مشطبة بجدران طوب وأرضية خرسانية', en: 'Unfinished interior with exposed brick walls and concrete floor' }),
  hero: photo('glass-staircase', 'IMG20250213153544.jpg', 'interior', glassSmall, glassLarge, 1205, 1600,
    { ar: 'السلالم والتفاصيل الداخلية', en: 'Staircases & interior details' },
    { ar: 'سلم بدرجات خشبية ودرابزين زجاجي، مع إضاءة وتشطيبات خشبية داخلية', en: 'Wooden staircase with glass balustrade, lighting and interior wood finishes' }),
  staircase: photo('illuminated-staircase', 'IMG-20260121-WA0046.jpg', 'interior', illuminatedSmall, illuminatedLarge, 960, 1280,
    { ar: 'درجات مضاءة. خطوط واضحة.', en: 'Illuminated steps. Clean lines.' },
    { ar: 'سلم داخلي بدرابزين زجاجي وإضاءة مخفية حول الأرضية الرخامية', en: 'Interior staircase with glass balustrade and concealed lighting along the marble floor' }),
  entrance: photo('planted-entrance', 'WhatsApp Image 2026-07-22 at 7.52.35 PM (4).jpeg', 'interior', entranceSmall, entranceLarge, 1200, 1600,
    { ar: 'تشطيبات المدخل الداخلي', en: 'Interior entrance finishes' },
    { ar: 'مدخل داخلي بأرضية رخامية وزراعة أسفل السلم وإضاءة مخفية', en: 'Interior entrance with marble flooring, planting beneath the stairs and concealed lighting' }),
  kitchen: photo('kitchen-finishing', 'IMG_٢٠٢٤٠٧٢٤_١٩٥٣٤٨.jpg', 'interior', kitchenSmall, kitchenLarge, 1600, 1200,
    { ar: 'الخشب والأسطح وتفاصيل المطبخ', en: 'Joinery, surfaces & kitchen details' },
    { ar: 'تشطيبات مطبخ بخزائن داكنة وأسطح حجرية وإضاءة سقف', en: 'Kitchen finishes with dark cabinetry, stone surfaces and ceiling lighting' }),
  stone: photo('stone-finishing', 'IMG-20260121-WA0131.jpg', 'interior', stoneSmall, stoneLarge, 1200, 1600,
    { ar: 'الحجر والإضاءة', en: 'Stone & light' },
    { ar: 'تفاصيل كسوة حجرية وحوض ومرايا بإضاءة مخفية', en: 'Stone cladding, washbasin and mirror details with concealed lighting' }),
  facade: photo('facade-execution', 'IMG20241204110741.jpg', 'exterior', facadeSmall, facadeLarge, 1600, 1205,
    { ar: 'تشطيبات الواجهات — أثناء التنفيذ', en: 'Facade finishes — in progress' },
    { ar: 'واجهة مبنى أثناء التنفيذ بكسوة حجرية ونوافذ وأعمال موقع', en: 'Building facade in progress with stone cladding, windows and ongoing site work' }),
  structure: photo('staircase-structure', 'IMG_٢٠٢٤٠٦٠٥_١٣٤٢٣٢.jpg', 'execution', structureSmall, structureLarge, 1600, 1200,
    { ar: 'هيكل السلم — أثناء التنفيذ', en: 'Staircase structure — in progress' },
    { ar: 'هيكل معدني لسلم داخلي أثناء أعمال التنفيذ والتشطيب', en: 'Steel interior staircase structure during construction and finishing' }),
  living: photo('living-staircase', 'IMG_٢٠٢٤٠٧٣٠_٠٩٢٢٠٤.jpg', 'interior', livingSmall, livingLarge, 1600, 2133,
    { ar: 'الرخام والباركيه', en: 'Marble & parquet' },
    { ar: 'صالة معيشة بأرضية باركيه متعرجة وسلم رخامي أسود بدرابزين زجاجي', en: 'Living room with herringbone parquet flooring and a black marble staircase with glass balustrade' }),
  wardrobe: photo('wardrobe-joinery', 'IMG_٢٠٢٤٠٦١٠_١٦٥٦٥٧.jpg', 'interior', wardrobeSmall, wardrobeLarge, 1600, 2133,
    { ar: 'الخزائن والنجارة', en: 'Wardrobes & joinery' },
    { ar: 'غرفة ملابس بخزائن خشبية وأبواب زجاجية برونزية وإضاءة مخفية', en: 'Dressing room with wooden wardrobes, bronze glass doors and concealed lighting' }),
  gardenCorner: photo('garden-corner', 'IMG_٢٠٢٤٠٧٣١_١٩٥٥٢٩.jpg', 'exterior', gardenCornerSmall, gardenCornerLarge, 1600, 2133,
    { ar: 'تنسيق الحدائق والإضاءة', en: 'Garden landscaping & lighting' },
    { ar: 'ركن حديقة بنخيل وزراعات وإضاءة أرضية مسائية', en: 'Garden corner with palms, planting and evening ground lighting' }),
  gardenPath: photo('garden-path', 'IMG_٢٠٢٤٠٧٣١_١٩٥٥٣٤.jpg', 'exterior', gardenPathSmall, gardenPathLarge, 1600, 2133,
    { ar: 'ممرات الحديقة والنجيلة', en: 'Garden paths & lawn' },
    { ar: 'ممر حديقة بجوار نجيلة وزراعات بإضاءة خارجية وقت الغروب', en: 'Garden path beside lawn and planting with outdoor lighting at dusk' }),
  gardenLawn: photo('garden-lawn', 'IMG_٢٠٢٤٠٧٣١_١٩٥٥٢٦.jpg', 'exterior', gardenLawnSmall, gardenLawnLarge, 1600, 2133,
    { ar: 'المساحات الخضراء', en: 'Green areas' },
    { ar: 'مساحة خضراء منسقة حول مبنى بإضاءة حدائق', en: 'Landscaped green area around a building with garden lighting' }),
  poolVilla: photo('pool-villa', 'فيلا-للبيع-في-الشيخ-زايد-مصر-1.jpg', 'exterior', poolVillaSmall, poolVillaLarge, 1600, 2133,
    { ar: 'حمامات السباحة', en: 'Swimming pools' },
    { ar: 'صورة توضيحية لحمام سباحة خارجي بجانب فيلا وحديقة', en: 'Illustrative image of an outdoor swimming pool beside a villa and garden' }),
  sportsField: photo('sports-field', 'ai-generated', 'exterior', sportsFieldSmall, sportsFieldLarge, 1600, 2133,
    { ar: 'الملاعب الرياضية', en: 'Sports fields' },
    { ar: 'صورة توضيحية لملعب كرة قدم بنجيلة مخططة وقت الغروب', en: 'Illustrative image of a striped-turf soccer pitch at sunset' }),
};

/** Opening specialties: four rotating panels. `illustrative` marks non-real photos that must carry the badge. */
export const openingSpecialties = [
  {
    id: 'contracting',
    label: { ar: 'المقاولات العامة والتشطيبات', en: 'General Contracting & Finishing' },
    description: { ar: 'أعمال مقاولات متكاملة وتشطيبات داخلية وخارجية تُنفَّذ بعناية بالتفاصيل.', en: 'Complete contracting works and interior/exterior finishes executed with attention to detail.' },
    photos: [workPhotography.hero, workPhotography.living, workPhotography.wardrobe, workPhotography.kitchen, workPhotography.stone, workPhotography.entrance],
    illustrative: false,
  },
  {
    id: 'pools',
    label: { ar: 'حمامات السباحة', en: 'Swimming Pools' },
    description: { ar: 'تنفيذ وتشطيب حمامات السباحة وأنظمة الفلترة.', en: 'Pool construction, finishing and filtration systems.' },
    photos: [workPhotography.poolVilla],
    illustrative: true,
  },
  {
    id: 'landscape',
    label: { ar: 'اللاندسكيب وشبكات الري', en: 'Landscape & Irrigation' },
    description: { ar: 'تنسيق الحدائق والمساحات الخضراء وشبكات الري الحديثة.', en: 'Garden and green-area landscaping with modern irrigation networks.' },
    photos: [workPhotography.gardenCorner, workPhotography.gardenPath, workPhotography.gardenLawn],
    illustrative: false,
  },
  {
    id: 'sports',
    label: { ar: 'الزراعات والملاعب الرياضية', en: 'Turfing & Sports Fields' },
    description: { ar: 'زراعة النجيل وتجهيز الملاعب الرياضية.', en: 'Turf planting and sports-field preparation.' },
    photos: [workPhotography.sportsField],
    illustrative: true,
  },
] as const;

/** Stage examples, not a claimed before/after sequence of one verified project. */
export const workStages = [
  { id: 'initial', photos: [workPhotography.initial] },
  { id: 'execution', photos: [workPhotography.structure, workPhotography.facade] },
  { id: 'finished', photos: [workPhotography.hero, workPhotography.staircase, workPhotography.entrance, workPhotography.kitchen, workPhotography.stone] },
] as const;

