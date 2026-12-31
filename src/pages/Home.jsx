import HeroProductos from '../components/HeroProductos'
import CategoriesSection from '../components/CategoriesSection'
import PromotionsSection from '../components/PromotionsSection'
import FeaturedProductsSection from '../components/FeaturedProductsSection'
import BenefitsSection from '../components/BenefitsSection'
import PublicacionesSection from '../components/PublicacionesSection'
import AboutSection from '../components/AboutSection'

export default function Home() {
  return (
    <>
      <HeroProductos />
      <PublicacionesSection />
      <CategoriesSection />
      <PromotionsSection />
      <FeaturedProductsSection />
      <BenefitsSection />
      <AboutSection />
    </>
  )
}