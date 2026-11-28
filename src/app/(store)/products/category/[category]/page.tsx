import ProductGridSection from "@/app/components/sections/product_grid";

export default async function ProductCategory({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return (
    <ProductGridSection query={{ filter: `category=${category}` }} />
  );
}
