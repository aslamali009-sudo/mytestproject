import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const brands = [
  {
    name: "American Vintage",
    category: "Fashion & Footwear",
    tagline: "The Art of Second Skin",
    description: "A French fashion house founded in 2005 by Michaël Azoulay, American Vintage reinvents wardrobe essentials into sophisticated, effortless pieces. It masterfully blends Californian ease with Parisian chic, focusing on natural materials.",
    details: "Known for its palette of nuanced colors and use of natural fibers, American Vintage has become a global reference for elevated basics.",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2070",
    website: "https://www.americanvintage-store.com",
    presence: "Premium boutiques across key Middle East fashion hubs."
  },
  {
    name: "The Face Shop UAE",
    category: "Beauty & Accessories",
    tagline: "Natural Beauty Pioneer",
    description: "A global pioneer in Korean beauty since 2003, The Face Shop offers skincare and cosmetics inspired by the wisdom of nature.",
    details: "Under BIAS Retail LLC, The Face Shop has established a dominant presence in the UAE with 16 physical stores in premium locations.",
    image: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&q=80&w=2070",
    website: "https://thefaceshopuae.com",
    presence: "16 Stores across UAE"
  },
  {
    name: "Alain Ducasse Cafe",
    category: "Food & Beverage (F&B)",
    tagline: "Pinnacle of Culinary Art",
    description: "Representing the pinnacle of French culinary art, the Alain Ducasse Cafe brand represents culinary excellence and a contemporary approach to haute cuisine.",
    details: "The Ducasse philosophy centers on the product, respect for the earth, and the transmission of knowledge.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2070",
    website: "https://www.ducasse-paris.com",
    presence: "Exclusive boutiques and specialty dining concepts."
  }
];

export async function GET() {
  await prisma.brand.deleteMany({});
  for (const b of brands) {
    await prisma.brand.create({ data: b });
  }

  // Seed site content (to replace hardcoded texts)
  await prisma.contentBlock.deleteMany({});
  await prisma.contentBlock.create({
    data: {
      id: "home-about",
      title: "About Us",
      content: "BIAS Retail LLC is a dynamic retail franchise organization established in 2012 with a clear mission: to bring exceptional international brands to the Middle East and elevate the region's retail landscape. With deep-rooted market expertise and a passion for innovation, we specialize in building and scaling select global brands across Fashion, Beauty, and Hospitality.\n\nOver the years, our portfolio has grown to include iconic names such as American Vintage, The Face Shop UAE, and hospitality concepts associated with the culinary excellence of Alain Ducasse Cafe. Each partnership reflects our commitment to quality, authenticity, and customer-centric retailing.\n\nAt BIAS Retail LLC, we pride ourselves on crafting fresh and engaging retail platforms that deliver memorable shopping and lifestyle experiences. We work closely with industry-leading partners to ensure that our stores consistently exceed customer expectations — from curated selections to immersive brand environments.\n\nOur approach is built on long-term, mutually rewarding relationships with global brands, enabling us to introduce distinctive concepts, world-class products, and premium experiences to customers across the Middle East.\n\nWith a focus on Fashion & Footwear, Beauty & Lifestyle, and Hospitality, we continue to drive growth by bringing in-demand international brands closer to local audiences, while upholding the highest operational and service standards."
    }
  });

  return NextResponse.json({ message: "Seeded successfully!" });
}
