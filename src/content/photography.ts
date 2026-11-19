import stsbS from '@/assets/photography/stage-sports-before-640.webp.asset.json';
import stsbL from '@/assets/photography/stage-sports-before-1600.webp.asset.json';
import stinit2S from '@/assets/photography/stage-init-2-640.webp.asset.json';
import stinit2L from '@/assets/photography/stage-init-2-1600.webp.asset.json';
import stinit3S from '@/assets/photography/stage-init-3-640.webp.asset.json';
import stinit3L from '@/assets/photography/stage-init-3-1600.webp.asset.json';
import stinit4S from '@/assets/photography/stage-init-4-640.webp.asset.json';
import stinit4L from '@/assets/photography/stage-init-4-1600.webp.asset.json';
import stexec2S from '@/assets/photography/stage-exec-2-640.webp.asset.json';
import stexec2L from '@/assets/photography/stage-exec-2-1600.webp.asset.json';
import stexec3S from '@/assets/photography/stage-exec-3-640.webp.asset.json';
import stexec3L from '@/assets/photography/stage-exec-3-1600.webp.asset.json';
import stexec4S from '@/assets/photography/stage-exec-4-640.webp.asset.json';
import stexec4L from '@/assets/photography/stage-exec-4-1600.webp.asset.json';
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
import pool1Small from '@/assets/photography/pool-1-640.webp.asset.json';
import pool1Large from '@/assets/photography/pool-1-1600.webp.asset.json';
import pool2Small from '@/assets/photography/pool-2-640.webp.asset.json';
import pool2Large from '@/assets/photography/pool-2-1600.webp.asset.json';
import pool3Small from '@/assets/photography/pool-3-640.webp.asset.json';
import pool3Large from '@/assets/photography/pool-3-1600.webp.asset.json';
import pool4Small from '@/assets/photography/pool-4-640.webp.asset.json';
import pool4Large from '@/assets/photography/pool-4-1600.webp.asset.json';
import sports2Small from '@/assets/photography/sports-2-640.webp.asset.json';
import sports2Large from '@/assets/photography/sports-2-1600.webp.asset.json';
import sports3Small from '@/assets/photography/sports-3-640.webp.asset.json';
import sports3Large from '@/assets/photography/sports-3-1600.webp.asset.json';
import sports4Small from '@/assets/photography/sports-4-640.webp.asset.json';
import sports4Large from '@/assets/photography/sports-4-1600.webp.asset.json';
import land1Small from '@/assets/photography/land-1-640.webp.asset.json';
import land1Large from '@/assets/photography/land-1-1600.webp.asset.json';
import land2Small from '@/assets/photography/land-2-640.webp.asset.json';
import land2Large from '@/assets/photography/land-2-1600.webp.asset.json';
import land3Small from '@/assets/photography/land-3-640.webp.asset.json';
import land3Large from '@/assets/photography/land-3-1600.webp.asset.json';
import finish1Small from '@/assets/photography/finish-1-640.webp.asset.json';
import finish1Large from '@/assets/photography/finish-1-1600.webp.asset.json';
import finish2Small from '@/assets/photography/finish-2-640.webp.asset.json';
import finish2Large from '@/assets/photography/finish-2-1600.webp.asset.json';
import finish3Small from '@/assets/photography/finish-3-640.webp.asset.json';
import finish3Large from '@/assets/photography/finish-3-1600.webp.asset.json';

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
  pool1: photo('pool-1', 'ai-generated', 'exterior', pool1Small, pool1Large, 1600, 2400,
    { ar: 'حمامات السباحة', en: 'Swimming pools' },
    { ar: 'حمام سباحة بمياه فيروزية ودكة حجرية ونخيل وقت الغروب', en: 'Turquoise swimming pool with stone deck and palms at sunset' }),
  pool2: photo('pool-2', 'ai-generated', 'exterior', pool2Small, pool2Large, 1600, 2400,
    { ar: 'حمامات السباحة', en: 'Swimming pools' },
    { ar: 'حمام سباحة بإضاءة تحت الماء وقت المساء', en: 'Swimming pool with underwater lighting in the evening' }),
  pool3: photo('pool-3', 'ai-generated', 'exterior', pool3Small, pool3Large, 1600, 2400,
    { ar: 'حمامات السباحة', en: 'Swimming pools' },
    { ar: 'حمام سباحة بموزاييك أزرق ودكة خشبية وبرجولة', en: 'Blue mosaic pool with wooden deck and pergola' }),
  pool4: photo('pool-4', 'ai-generated', 'exterior', pool4Small, pool4Large, 1600, 2400,
    { ar: 'حمامات السباحة', en: 'Swimming pools' },
    { ar: 'حمام سباحة بشلال صخري وسط حديقة بإضاءة مسائية', en: 'Pool with rock waterfall in an evening-lit garden' }),
  sports2: photo('sports-2', 'ai-generated', 'exterior', sports2Small, sports2Large, 1600, 2400,
    { ar: 'الملاعب الرياضية', en: 'Sports fields' },
    { ar: 'ملعب كرة قدم بنجيلة مخططة تحت كشافات ليلية', en: 'Striped-turf football pitch under night floodlights' }),
  sports3: photo('sports-3', 'ai-generated', 'exterior', sports3Small, sports3Large, 1600, 2400,
    { ar: 'الملاعب الرياضية', en: 'Sports fields' },
    { ar: 'ملعب بادل بنجيلة صناعية وحوائط زجاجية', en: 'Padel court with artificial turf and glass walls' }),
  sports4: photo('sports-4', 'ai-generated', 'exterior', sports4Small, sports4Large, 1600, 2400,
    { ar: 'الملاعب الرياضية', en: 'Sports fields' },
    { ar: 'ملعب كرة بنجيلة صناعية وكشافات وقت الغروب', en: 'Artificial-turf football field with floodlights at sunset' }),
  land1: photo('land-1', 'ai-generated', 'exterior', land1Small, land1Large, 1600, 2400,
    { ar: 'اللاندسكيب', en: 'Landscape' },
    { ar: 'حديقة فيلا بنخيل وممر حجري وإضاءة أرضية مسائية', en: 'Villa garden with palms, stone walkway and evening ground lights' }),
  land2: photo('land-2', 'ai-generated', 'exterior', land2Small, land2Large, 1600, 2400,
    { ar: 'اللاندسكيب', en: 'Landscape' },
    { ar: 'تنسيق حديقة بعنصر مائي وزراعات زينة وإضاءة دافئة', en: 'Garden design with a water feature, ornamental planting and warm lighting' }),
  land3: photo('land-3', 'ai-generated', 'exterior', land3Small, land3Large, 1600, 2400,
    { ar: 'شبكات الري', en: 'Irrigation' },
    { ar: 'نجيلة خضراء مع رشاشات ري أوتوماتيكية وقت الشروق', en: 'Green lawn with automatic pop-up sprinklers at sunrise' }),
  finish1: photo('finish-1', 'ai-generated', 'interior', finish1Small, finish1Large, 1600, 2400,
    { ar: 'التشطيبات الداخلية', en: 'Interior finishes' },
    { ar: 'حمام برخام بيج وشاور زجاجي وإضاءة مخفية دافئة', en: 'Beige marble bathroom with glass shower and warm concealed lighting' }),
  finish2: photo('finish-2', 'ai-generated', 'interior', finish2Small, finish2Large, 1600, 2400,
    { ar: 'التشطيبات الداخلية', en: 'Interior finishes' },
    { ar: 'غرفة معيشة بسقف جبس بإضاءة مخفية وأرضية رخام', en: 'Living room with cove-lit gypsum ceiling and marble floor' }),
  finish3: photo('finish-3', 'ai-generated', 'interior', finish3Small, finish3Large, 1600, 2400,
    { ar: 'التشطيبات الداخلية', en: 'Interior finishes' },
    { ar: 'مطبخ بخزائن خشب داكن وسطح رخام أبيض وإضاءة دافئة', en: 'Kitchen with dark wood cabinets, white marble worktop and warm lighting' }),
  stinit2: photo('stage-init-2', 'ai-generated', 'execution', stinit2S, stinit2L, 1600, 2400,
    { ar: 'هيكل خرساني قبل التشطيب', en: 'Concrete shell before finishing' },
    { ar: 'فيلا على المحارة بأعمدة خرسانية وجدران طوب', en: 'Villa shell with concrete columns and brick walls' }),
  stinit3: photo('stage-init-3', 'ai-generated', 'execution', stinit3S, stinit3L, 1600, 2400,
    { ar: 'حفر حمام السباحة', en: 'Pool excavation' },
    { ar: 'حفر حمام سباحة بحديد تسليح قبل الصب', en: 'Pool pit with rebar before casting' }),
  stinit4: photo('stage-init-4', 'ai-generated', 'execution', stinit4S, stinit4L, 1600, 2400,
    { ar: 'أرض الحديقة قبل التنسيق', en: 'Garden plot before landscaping' },
    { ar: 'أرض رملية خلف فيلا قبل أعمال اللاندسكيب', en: 'Sandy villa backyard before landscaping' }),
  stexec2: photo('stage-exec-2', 'ai-generated', 'execution', stexec2S, stexec2L, 1600, 2400,
    { ar: 'أعمال المحارة والجبس', en: 'Plaster & gypsum works' },
    { ar: 'تشطيب داخلي جارٍ بمحارة وهيكل جبس وتمديدات كهرباء', en: 'Interior finishing in progress with plaster, gypsum framing and conduits' }),
  stexec3: photo('stage-exec-3', 'ai-generated', 'execution', stexec3S, stexec3L, 1600, 2400,
    { ar: 'تنفيذ حمام السباحة', en: 'Pool construction' },
    { ar: 'حمام سباحة أثناء العزل والتبليط', en: 'Pool during waterproofing and tiling' }),
  stexec4: photo('stage-exec-4', 'ai-generated', 'execution', stexec4S, stexec4L, 1600, 2400,
    { ar: 'تمديد شبكات الري والزراعة', en: 'Irrigation & planting works' },
    { ar: 'مواسير ري في خنادق وزراعة نخيل جديد', en: 'Irrigation pipes in trenches and new palms being planted' }),
  stsportsBefore: photo('stage-sports-before', 'ai-generated', 'execution', stsbS, stsbL, 1600, 2400,
    { ar: 'أرض الملعب قبل زراعة النجيل', en: 'Field plot before turfing' },
    { ar: 'أرض ملعب ممهدة قبل تركيب النجيل', en: 'Levelled field plot before turf installation' }),
};

/** Opening specialties: four rotating panels, each crossfading through its photo set. */
export const openingSpecialties = [
  {
    id: 'contracting',
    label: { ar: 'المقاولات العامة والتشطيبات', en: 'General Contracting & Finishing' },
    description: { ar: 'أعمال مقاولات متكاملة وتشطيبات داخلية وخارجية تُنفَّذ بعناية بالتفاصيل.', en: 'Complete contracting works and interior/exterior finishes executed with attention to detail.' },
    photos: [workPhotography.hero, workPhotography.living, workPhotography.wardrobe, workPhotography.kitchen, workPhotography.stone, workPhotography.entrance, workPhotography.finish1, workPhotography.finish2, workPhotography.finish3],
  },
  {
    id: 'pools',
    label: { ar: 'حمامات السباحة', en: 'Swimming Pools' },
    description: { ar: 'تنفيذ وتشطيب حمامات السباحة وأنظمة الفلترة.', en: 'Pool construction, finishing and filtration systems.' },
    photos: [workPhotography.poolVilla, workPhotography.pool1, workPhotography.pool2, workPhotography.pool3, workPhotography.pool4],
  },
  {
    id: 'landscape',
    label: { ar: 'اللاندسكيب وشبكات الري', en: 'Landscape & Irrigation' },
    description: { ar: 'تنسيق الحدائق والمساحات الخضراء وشبكات الري الحديثة.', en: 'Garden and green-area landscaping with modern irrigation networks.' },
    photos: [workPhotography.gardenCorner, workPhotography.gardenPath, workPhotography.gardenLawn, workPhotography.land1, workPhotography.land2, workPhotography.land3],
  },
  {
    id: 'sports',
    label: { ar: 'الزراعات والملاعب الرياضية', en: 'Turfing & Sports Fields' },
    description: { ar: 'زراعة النجيل وتجهيز الملاعب الرياضية.', en: 'Turf planting and sports-field preparation.' },
    photos: [workPhotography.sportsField, workPhotography.sports2, workPhotography.sports3, workPhotography.sports4],
  },
] as const;

/** Stage examples, not a claimed before/after sequence of one verified project. */
/** One before (site received, under construction) / after (finished) pair per specialty; AI examples, not one verified project. */
export const workStages = [
  { id: 'contracting', label: openingSpecialties[0].label, before: workPhotography.stinit2, after: workPhotography.finish2 },
  { id: 'pools', label: openingSpecialties[1].label, before: workPhotography.stinit3, after: workPhotography.pool3 },
  { id: 'landscape', label: openingSpecialties[2].label, before: workPhotography.stinit4, after: workPhotography.land1 },
  { id: 'sports', label: openingSpecialties[3].label, before: workPhotography.stsportsBefore, after: workPhotography.sports4 },
] as const;
