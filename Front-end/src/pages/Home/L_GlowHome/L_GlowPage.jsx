import { styled, Box } from "@mui/material";

import HeroSection from "./L_GlowComponents/HeroSection";
import CuratedSection from "./L_GlowComponents/CuratedSection";
import ReviewsSection from "./L_GlowComponents/ReviewsSection";
import NewsletterBanner from "./L_GlowComponents/NewsletterBanner";

const PageWrapper = styled(Box)({
  minHeight: "100vh",
  background: "linear-gradient(135deg, #FDECEF 0%, #FBE6EA 40%, #FDF0F3 100%)",
  paddingBottom: "64px",
});

export default function L_GlowPage() {
  return (
    <PageWrapper>
      <HeroSection />
      <CuratedSection />
      <ReviewsSection />
      <NewsletterBanner />
    </PageWrapper>
  );
}