import HeroSection from '../components/home/HeroSection';
import BrandTrustStrip from '../components/home/BrandTrustStrip';
import CollectionSection from '../components/home/CollectionSection';
import IngredientSpotlight from '../components/home/IngredientSpotlight';
import BrandPhilosophy from '../components/home/BrandPhilosophy';
import DailyCareRoutine from '../components/home/DailyCareRoutine';
import CustomerReviews from '../components/home/CustomerReviews';
import SkincareGuide from '../components/home/SkincareGuide';

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandTrustStrip />
      <CollectionSection />
      <DailyCareRoutine />
      <IngredientSpotlight />
      <BrandPhilosophy />
      <CustomerReviews reviews={[]} />
      <SkincareGuide />
    </>
  );
}
