
import { AspectRatio, StyleTemplate, PromptTemplates } from './types';
import { SquareIcon, PortraitIcon, LandscapeIcon, StoryIcon, WideIcon } from './components/icons';

export const ASPECT_RATIOS: AspectRatio[] = [
  { name: 'Square', value: '1:1', width: 1024, height: 1024, icon: SquareIcon },
  { name: 'Portrait', value: '3:4', width: 768, height: 1024, icon: PortraitIcon },
  { name: 'Wide', value: '4:3', width: 1024, height: 768, icon: WideIcon },
  { name: 'Landscape', value: '16:9', width: 1344, height: 768, icon: LandscapeIcon },
  { name: 'Story', value: '9:16', width: 768, height: 1344, icon: StoryIcon },
];

export const STYLE_TEMPLATES: StyleTemplate[] = [
  {
    name: 'Luxury Studio',
    prompt: {
      scene: 'A minimalist dark marble surface with a soft, out-of-focus grey background.',
      lighting: 'Dramatic, single-source studio lighting from the side to create deep shadows.',
      style: 'High-detail macro shot, professional e-commerce studio photography.',
      elements: 'A subtle, faint reflection of the product on the marble surface.',
    },
  },
  {
    name: 'Summer Beach',
    prompt: {
      scene: 'On clean, white sand with a softly blurred turquoise ocean in the background.',
      lighting: 'Bright, direct natural daylight, creating a vibrant and airy mood.',
      style: 'Lifestyle photography, hyper-realistic, shallow depth of field (bokeh).',
      elements: 'A single seashell and a palm leaf shadow in the corner.',
    },
  },
  {
    name: 'Forest Floor',
    prompt: {
      scene: 'Resting on a bed of lush, green moss next to an old tree root.',
      lighting: 'Dappled sunlight filtering through a dense forest canopy.',
      style: 'Natural and organic feel, shot from a low angle.',
      elements: 'A few scattered dewdrops on the moss around the product.',
    },
  },
  {
    name: 'Cyberpunk City',
    prompt: {
      scene: 'A wet, reflective asphalt street with neon signs blurred in the background.',
      lighting: 'Moody, cinematic atmosphere with vibrant neon reflections on the product.',
      style: '3D render style, futuristic, high-contrast.',
      elements: 'Wisps of steam rising from a nearby sewer grate.',
    },
  },
  {
    name: 'Minimalist Loft',
    prompt: {
      scene: 'On a polished concrete floor in a bright, airy industrial loft with large windows.',
      lighting: 'Clean, bright, indirect natural light from large windows.',
      style: 'Minimalist e-commerce shot, clean and sharp focus.',
      elements: 'A single, large green plant like a Fiddle Leaf Fig blurred in the background.',
    },
  },
  {
    name: 'Autumn Park',
    prompt: {
      scene: 'Resting on a pile of crisp, colorful autumn leaves in a park.',
      lighting: 'Soft, golden hour light filtering through the trees.',
      style: 'Warm and inviting lifestyle photo, with a shallow depth of field.',
      elements: 'A few acorns scattered nearby.',
    },
  },
  {
    name: 'Snowy Peak',
    prompt: {
      scene: 'On a fresh patch of pristine white snow with a majestic, out-of-focus mountain range behind.',
      lighting: 'Bright, crisp, cool-toned daylight reflecting off the snow.',
      style: 'Adventurous and epic style, wide-angle feel.',
      elements: 'A subtle lens flare from the sun.',
    },
  },
  {
    name: 'Cozy Fireplace',
    prompt: {
      scene: 'On a rustic stone hearth in front of a gently crackling fire.',
      lighting: 'Warm, flickering light from the fireplace, creating a cozy and intimate mood.',
      style: 'Comfortable and homey lifestyle shot.',
      elements: 'A corner of a knitted blanket is visible on the side.',
    },
  },
  {
    name: 'Art Deco Bar',
    prompt: {
      scene: 'A polished brass bar top with a background of geometric, gold-inlay patterns.',
      lighting: 'Dim, moody, atmospheric lighting with sharp highlights on the brass.',
      style: 'Elegant and sophisticated, reminiscent of the 1920s.',
      elements: 'A classic cocktail glass blurred in the background.',
    },
  },
  {
    name: 'Zen Garden',
    prompt: {
      scene: 'Placed on fine white sand with raked patterns, next to a smooth, dark river stone.',
      lighting: 'Soft, overcast, diffused daylight.',
      style: 'Peaceful, clean, and minimalist with a Japanese aesthetic.',
      elements: 'A single bamboo stalk in the corner.',
    },
  },
  {
    name: 'Science Lab',
    prompt: {
      scene: 'On a clean, stainless steel countertop in a modern, sterile laboratory.',
      lighting: 'Bright, even, clinical fluorescent lighting.',
      style: 'High-tech and precise, sharp focus on the product.',
      elements: 'A few glass beakers and test tubes out of focus in the background.',
    },
  },
  {
    name: 'Pastel Pop',
    prompt: {
      scene: 'A flat, solid pastel-colored background, like millennial pink or baby blue.',
      lighting: 'Soft, shadowless studio lighting.',
      style: 'Modern, pop-art style, graphic and bold.',
      elements: 'Geometric shapes of a contrasting color floating in the background.',
    },
  },
  {
    name: 'Old Library',
    prompt: {
      scene: 'On a dark mahogany table, surrounded by old, leather-bound books.',
      lighting: 'Warm light from a green banker\'s lamp, creating an academic mood.',
      style: 'Classic, intellectual, and slightly mysterious.',
      elements: 'A pair of vintage spectacles resting on an open book.',
    },
  },
  {
    name: 'Volcanic Rock',
    prompt: {
      scene: 'On a piece of sharp, black volcanic rock with a misty, barren landscape behind.',
      lighting: 'Dramatic, high-contrast light as if from an overcast sky.',
      style: 'Raw, powerful, and rugged.',
      elements: 'Wisps of white smoke or fog drifting in the background.',
    },
  },
  {
    name: 'Poolside',
    prompt: {
      scene: 'On the tiled edge of a bright blue swimming pool.',
      lighting: 'Bright, direct summer sun creating caustic reflections from the water.',
      style: 'Fresh, clean, and refreshing lifestyle shot.',
      elements: 'Water droplets splashed on the tiles near the product.',
    },
  },
  {
    name: 'Marble Vanity',
    prompt: {
      scene: 'On a luxurious white and grey marble bathroom vanity.',
      lighting: 'Soft, flattering light, as if from a large, frosted window.',
      style: 'Clean, elegant, and modern, suitable for cosmetics or skincare.',
      elements: 'A single, perfect white orchid blossom in a simple vase.',
    },
  },
  {
    name: 'Industrial Warehouse',
    prompt: {
      scene: 'On a weathered wooden crate inside a vast, empty warehouse with concrete walls.',
      lighting: 'Beams of light shining through dusty windows high up on the walls.',
      style: 'Gritty, urban, and authentic.',
      elements: 'A chain hoist hanging in the blurred background.',
    },
  },
  {
    name: 'Holographic Grid',
    prompt: {
      scene: 'Floating above a glowing, digital grid that extends into the horizon.',
      lighting: 'Neon and holographic light emanating from the grid below.',
      style: 'Futuristic, cyberpunk, and high-tech 3D render.',
      elements: 'Digital particles and data streams flowing in the air.',
    },
  },
  {
    name: 'Italian Cafe',
    prompt: {
      scene: 'On a small, round marble cafe table on a cobblestone street.',
      lighting: 'Warm, late afternoon sun, creating long, soft shadows.',
      style: 'Romantic, charming, and relaxed lifestyle photography.',
      elements: 'A cup of espresso and a small biscotti on a saucer nearby.',
    },
  },
  {
    name: 'Silk Drapes',
    prompt: {
      scene: 'Nestled in soft, flowing folds of luxurious silk fabric.',
      lighting: 'Soft, diffused light that accentuates the texture and sheen of the silk.',
      style: 'Elegant, sensual, and luxurious close-up shot.',
      elements: 'A few scattered pearls on the fabric.',
    },
  },
];

export const PROMPT_TEMPLATES: PromptTemplates = {
  scene: [
    { name: 'Marble Surface', value: 'On a dark, reflective marble surface with a soft, out-of-focus background.' },
    { name: 'Sandy Beach', value: 'On clean, white sand with a softly blurred turquoise ocean in the background.' },
    { name: 'Forest Floor', value: 'Resting on a bed of lush, green moss next to an old tree root.' },
    { name: 'Polished Concrete', value: 'On a polished concrete floor in a bright, airy industrial loft.' },
    { name: 'Wooden Crate', value: 'On a weathered wooden crate inside a vast, empty warehouse.' },
    { name: 'Reflective Asphalt', value: 'On a wet, reflective asphalt street with neon signs blurred in the background.' },
    { name: 'Luxury Silk', value: 'Nestled in soft, flowing folds of luxurious silk fabric.' },
    { name: 'Zen Garden', value: 'Placed on fine white sand with raked patterns, next to a smooth, dark river stone.' },
  ],
  lighting: [
    { name: 'Dramatic Side-Lit', value: 'Dramatic, single-source studio lighting from the side to create deep shadows.' },
    { name: 'Bright Natural', value: 'Bright, direct natural daylight, creating a vibrant and airy mood.' },
    { name: 'Dappled Sunlight', value: 'Dappled sunlight filtering through a dense forest canopy.' },
    { name: 'Golden Hour', value: 'Soft, golden hour light filtering through trees, creating long shadows.' },
    { name: 'Cinematic Neon', value: 'Moody, cinematic atmosphere with vibrant neon reflections on the product.' },
    { name: 'Soft & Shadowless', value: 'Soft, shadowless studio lighting, creating a clean look.' },
    { name: 'Warm Firelight', value: 'Warm, flickering light from a fireplace, creating a cozy and intimate mood.' },
    { name: "Crisp & Cool", value: 'Bright, crisp, cool-toned daylight reflecting off snow or water.' },
  ],
  style: [
    { name: 'E-commerce Macro', value: 'High-detail macro shot, professional e-commerce studio photography, sharp focus.' },
    { name: 'Lifestyle Bokeh', value: 'Lifestyle photography, hyper-realistic, shallow depth of field (bokeh).' },
    { name: 'Low Angle Shot', value: 'Shot from a low angle to create a sense of scale and importance.' },
    { name: '3D Render', value: 'Futuristic, high-contrast, 3D render style.' },
    { name: 'Minimalist Clean', value: 'Minimalist e-commerce shot, clean and sharp focus with ample negative space.' },
    { name: 'Gritty & Urban', value: 'Gritty, urban, and authentic style, with texture and imperfections.' },
    { name: 'Pop Art', value: 'Modern, pop-art style, graphic and bold with solid colors.' },
    { name: 'Elegant & Sophisticated', value: 'Elegant and sophisticated, with a classic and timeless feel.' },
  ],
  elements: [
    { name: 'Subtle Reflection', value: 'A subtle, faint reflection of the product on the surface.' },
    { name: 'Water Droplets', value: 'A few scattered dewdrops or water splashes on or around the product.' },
    { name: 'Floating Shapes', value: 'Geometric shapes of a contrasting color floating in the background.' },
    { name: 'Rising Steam', value: 'Wisps of steam or smoke rising around the product.' },
    { name: 'Blurred Botanicals', value: 'A single, large green plant or flower blossom blurred in the background.' },
    { name: 'Scattered Petals', value: 'A few flower petals scattered on the surface around the product.' },
    { name: 'Lens Flare', value: 'A subtle, natural-looking lens flare from a light source.' },
    { name: 'No Extra Elements', value: 'Clear background with no additional supporting elements.' },
  ]
};