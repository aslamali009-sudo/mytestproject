import { getBrands } from "@/actions/brands";
import BrandsList from "./BrandsList";

export default async function BrandsPage() {
  const brands = await getBrands();
  
  return <BrandsList brands={brands} />;
}
