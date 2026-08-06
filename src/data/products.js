const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_3HW4Y2uEt0lP9K71wYmr8KMcA6K/hf_';

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Variant IDs, prices, and shade labels below are pulled live from the
// butyface-store Shopify Storefront API (see src/lib/shopify.js). Hex
// values are our own curated swatch colors — Shopify doesn't expose a
// color field, so they're chosen to match each real shade's label.
const SHOPIFY_PRODUCT = 'gid://shopify/Product/';
const SHOPIFY_VARIANT = 'gid://shopify/ProductVariant/';

const RAW_PRODUCTS = [
  {
    name: 'MAXFINE 5D Silk Fiber Mascara for Volume & Length',
    variants: '5 variants',
    cat: 'Mascara',
    shopifyId: SHOPIFY_PRODUCT + '9685239660695',
    price: 31.9,
    tagline: 'Five layers of silk fiber build dramatic volume and length without a single clump.',
    finish:
      'A buildable, jet-black formula that layers clean coat after coat — smudge-resistant, flake-free, and gentle enough for daily wear. Curls hold from morning through last call.',
    img: CDN + '20260806_004429_e638b407-a4a6-401f-a799-ca1aa09d98c5.png',
    hero: CDN + '20260806_003413_452b7aba-bc07-489d-b34f-7c8648498f52.png',
    macro: CDN + '20260806_003502_111167e4-f7cb-420d-94a5-9b85e1d83cad.png',
    video: CDN + '20260806_004546_255027f7-ebe2-4733-8d41-813a66040138.mp4',
    shades: [
      { name: '01 Black', hex: '#1c1a19', variantId: SHOPIFY_VARIANT + '48096914505879', available: true },
      { name: '02 Brown', hex: '#6b4a34', variantId: SHOPIFY_VARIANT + '48096914571415', available: true },
      { name: '03 White', hex: '#efe7dd', variantId: SHOPIFY_VARIANT + '48096914440343', available: true },
      { name: '04 Blue', hex: '#3b5b7c', variantId: SHOPIFY_VARIANT + '48096914538647', available: true },
      { name: '05 Purple', hex: '#6b4674', variantId: SHOPIFY_VARIANT + '48096914473111', available: true },
    ],
  },
  {
    name: '4D Silk Fiber Waterproof Mascara for Length and Curl',
    variants: '1 variant',
    cat: 'Mascara',
    shopifyId: SHOPIFY_PRODUCT + '9685239595159',
    price: 21.0,
    tagline: 'Waterproof silk fiber that lifts and lengthens through sweat, tears, and humidity.',
    finish:
      'A fine-bristle brush separates every lash for a fanned-out, feather-light finish. Water, sweat, and humidity don’t stand a chance — melts away easily with warm water and a gentle cleanser.',
    img: CDN + '20260806_003502_2a677efb-2516-43fe-b9e7-3084b2ae1f4c.png',
    hero: CDN + '20260806_003502_2a677efb-2516-43fe-b9e7-3084b2ae1f4c.png',
    macro: CDN + '20260806_003502_e4956730-ad0a-4fb2-a999-c3c4e2ae86d5.png',
    video: CDN + '20260806_004547_338686f0-7a0f-4f1b-83be-2334c1f4cd92.mp4',
    shades: [
      { name: 'Black', hex: '#1c1a19', variantId: SHOPIFY_VARIANT + '48096914374807', available: true },
    ],
  },
  {
    name: 'Non-Stick Velvet Matte Lip Gloss in Various Shades',
    variants: '12 variants',
    cat: 'Lip Gloss',
    shopifyId: SHOPIFY_PRODUCT + '9685239136407',
    price: 20.98,
    tagline: 'A velvet-matte gloss that glides on weightless and never sticks to itself.',
    finish:
      'Soft-focus matte pigment in a non-tacky base that feels like nothing at all. One swipe for a wash of color, two for full opacity that wears through coffee, lunch, and everything after.',
    img: CDN + '20260806_004429_a01b1d26-a1ea-423b-a21e-38f647e9bb83.png',
    hero: CDN + '20260806_003502_9cc1afbd-a689-4f4e-810a-8174df6ecd40.png',
    macro: CDN + '20260806_003413_e2278484-f22d-4555-8845-7cf8562aa5f3.png',
    video: CDN + '20260806_004546_e03ec7bf-f50d-4ea8-9006-e08ebe6faac6.mp4',
    shades: [
      { name: '01color', hex: '#cfa791', variantId: SHOPIFY_VARIANT + '48096911556759', available: true },
      { name: '02color', hex: '#a9636b', variantId: SHOPIFY_VARIANT + '48096911392919', available: true },
      { name: '03color', hex: '#e8b9b9', variantId: SHOPIFY_VARIANT + '48096911491223', available: true },
      { name: '04color', hex: '#c1704a', variantId: SHOPIFY_VARIANT + '48096911589527', available: true },
      { name: '05color', hex: '#8a3b4f', variantId: SHOPIFY_VARIANT + '48096911523991', available: true },
      { name: '06color', hex: '#a97452', variantId: SHOPIFY_VARIANT + '48096911720599', available: true },
      { name: '07color', hex: '#e2795c', variantId: SHOPIFY_VARIANT + '48096911622295', available: true },
      { name: '08color', hex: '#b98a95', variantId: SHOPIFY_VARIANT + '48096911425687', available: true },
      { name: '09color', hex: '#8a6352', variantId: SHOPIFY_VARIANT + '48096911655063', available: true },
      { name: '10color', hex: '#eccdd0', variantId: SHOPIFY_VARIANT + '48096911687831', available: true },
      { name: '11color', hex: '#c97b5e', variantId: SHOPIFY_VARIANT + '48096911458455', available: true },
      { name: '12color', hex: '#9c5a3c', variantId: SHOPIFY_VARIANT + '48096911360151', available: true },
    ],
  },
  {
    name: '12-Color Matte Lip Gloss in Nude Shades',
    variants: '2 variants',
    cat: 'Lip Gloss',
    shopifyId: SHOPIFY_PRODUCT + '9685239038103',
    price: 51.75,
    tagline: 'The nude wardrobe every makeup bag is missing, in two effortless everyday tones.',
    finish:
      'A whipped, powder-matte texture built entirely around nude — from bare-lip beige to soft rosy taupe. Lightweight, blurring, and made to be worn alone.',
    img: CDN + '20260806_004429_2e809601-3248-4cc5-b61a-c3f50c377586.png',
    hero: CDN + '20260806_003517_2a01506b-4877-4fa5-849a-d9ecd3780ed2.png',
    macro: CDN + '20260806_003517_9f9cdc82-dd60-4b59-a759-b0a1ccc65c7a.png',
    video: '',
    note: 'shade preview',
    shades: [
      { name: 'set / Three Years', hex: '#cfa791', variantId: SHOPIFY_VARIANT + '48096910966935', available: true },
      { name: 'Set A', hex: '#a9636b', variantId: SHOPIFY_VARIANT + '48096910999703', available: true },
    ],
  },
  {
    name: '3-Piece Matte Lip Gloss Set - Non-Stick to Cup',
    variants: '3 variants',
    cat: 'Lip Gloss',
    shopifyId: SHOPIFY_PRODUCT + '9685238775959',
    price: 38.59,
    tagline: 'Three cult-favorite mattes, bundled for the days you can’t choose just one.',
    finish:
      'A curated trio built to layer or wear solo — non-stick, cup-friendly, and long-wearing. The set that lives in every bag, from desk to dinner.',
    img: CDN + '20260806_004429_6c9d94e6-7157-40a2-959c-cc93f06c0dc7.png',
    hero: CDN + '20260806_003517_e5a4bedb-743b-4642-8011-e3dfaff705ec.png',
    macro: CDN + '20260806_003517_e943794c-efc7-44ae-860c-503b8176e1d6.png',
    video: CDN + '20260806_004546_909e63e5-3ac5-4569-bca0-ec913ccb200d.mp4',
    shades: [
      { name: 'B', hex: '#b98a95', variantId: SHOPIFY_VARIANT + '48096909459607', available: false },
      { name: 'C', hex: '#8a6352', variantId: SHOPIFY_VARIANT + '48096909492375', available: true },
      { name: 'New B', hex: '#c97b5e', variantId: SHOPIFY_VARIANT + '48096909525143', available: true },
    ],
  },
  {
    name: '2-in-1 Moisturizing Lip Gloss with Hydrating Finish',
    variants: '10 variants',
    cat: 'Lip Gloss',
    shopifyId: SHOPIFY_PRODUCT + '9682520211607',
    price: 30.0,
    tagline: 'Color and lip treatment in one swipe — hydration that actually shows up on the lips.',
    finish:
      'Shea butter and hyaluronic acid melt into a glassy, hydrating veil that treats lips while it colors them. Ten shades, one step, zero tackiness.',
    img: CDN + '20260806_004429_5d1a14ac-131d-402b-a658-e114b1b2a83c.png',
    hero: CDN + '20260806_003517_23814f16-9f4a-4aa2-85ac-1a2fb5a99c32.png',
    macro: CDN + '20260806_003517_943d364c-d806-4019-a37b-df7b39c69b98.png',
    video: CDN + '20260806_004546_af7a10f8-be74-4d1b-9294-e2b954bb3bf3.mp4',
    shades: [
      { name: 'Deep Pink', hex: '#c94f72', variantId: SHOPIFY_VARIANT + '48083891585175', available: true },
      { name: 'Nude Red', hex: '#a95a4a', variantId: SHOPIFY_VARIANT + '48083891617943', available: true },
      { name: 'Pink', hex: '#e59aa6', variantId: SHOPIFY_VARIANT + '48083891650711', available: true },
      { name: 'Orange Brown', hex: '#a8613a', variantId: SHOPIFY_VARIANT + '48083891683479', available: true },
      { name: 'Nude Pink', hex: '#d9a99b', variantId: SHOPIFY_VARIANT + '48083891716247', available: true },
      { name: 'Nude Orange', hex: '#d98a5a', variantId: SHOPIFY_VARIANT + '48083891749015', available: true },
      { name: 'Plum Red', hex: '#7a2f3c', variantId: SHOPIFY_VARIANT + '48083891781783', available: true },
      { name: 'Peach Pink', hex: '#e8a98f', variantId: SHOPIFY_VARIANT + '48083891814551', available: true },
      { name: 'Light Pink', hex: '#f0cdd4', variantId: SHOPIFY_VARIANT + '48083891847319', available: true },
      { name: 'Coral', hex: '#e2795c', variantId: SHOPIFY_VARIANT + '48083891880087', available: true },
    ],
  },
];

export const PRODUCTS = RAW_PRODUCTS.map((p) => ({
  ...p,
  slug: slugify(p.name),
}));

export const CATEGORIES = ['Mascara', 'Lip Gloss'];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatPrice(price) {
  return '$' + price.toFixed(2);
}

export const NAV = [
  { label: 'Home', hash: 'home' },
  { label: 'Catalog', hash: 'catalog' },
  { label: 'Service', hash: 'service' },
  { label: 'About', hash: 'about' },
  { label: 'Contact', hash: 'contact' },
];

export const LEGAL_LINKS = [
  { label: 'Terms of Service', path: '/terms' },
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Refund Policy', path: '/refund' },
];

export const LIFESTYLE_IMAGES = [
  { src: CDN + '20260806_004429_2d025f0b-cb51-4df8-a023-4e85502300c0.png', caption: 'Marble vanity' },
  { src: CDN + '20260806_004429_ca5735b6-8f19-42cc-bdce-204a88dfa6c0.png', caption: 'Slips into any bag' },
  { src: CDN + '20260806_004429_fb868493-6e86-44e8-8e71-a75e3fc42fe1.png', caption: 'Held to the light' },
  { src: CDN + '20260806_004429_a10cde13-7253-46ab-b71b-fd5b69130b1f.png', caption: 'After dark' },
];

export const FILM = {
  cinematicAd: CDN + '20260806_004530_a682ba89-0331-4a45-91e0-d091012183e9.mp4',
  ugcAd: CDN + '20260806_004530_d003fdb2-cbdb-4fed-ba92-3c61835ccfed.mp4',
  heroLoop: CDN + '20260806_004530_59d00f86-b46c-46dd-856e-c6f71acdaf43.mp4',
};

export const HERO_IMAGE = CDN + '20260806_003526_59f925fd-36bd-4263-9126-bac3f7d0ccc6.png';
export const ABOUT_IMAGE = CDN + '20260806_003526_3157ebf4-117e-4c95-986c-911e0d99a96e.png';
