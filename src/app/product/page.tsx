import type { Metadata } from "next";
import ProductHero from "@/components/product/product-hero";
import ProductCreateSection from "@/components/product/product-create-section";
import ProductDesignedSection from "@/components/product/product-designed-section";
import ProductFinalSection from "@/components/product/product-final-section";
import ProductLiquiditySection from "@/components/product/product-liquidity-section";
import ProductRevealController from "@/components/product/product-reveal-controller";
import ProductTrustSection from "@/components/product/product-trust-section";

export const metadata: Metadata = {
  title: "Products | Alloco",
  description: "Explore and trade theme ETP products from Alloco.",
};

export default function ProductPage() {
  return (
    <>
      <ProductHero />
      <ProductLiquiditySection />
      <ProductDesignedSection />
      <ProductCreateSection />
      <ProductTrustSection />
      <ProductFinalSection />
      <ProductRevealController />
    </>
  );
}
