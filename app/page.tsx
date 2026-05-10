import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import LearningPath from './components/LearningPath';
import IntroductionSection from './components/IntroductionSection';
import ConceptsSection from './components/ConceptsSection';
import CashBookInteractive from './components/CashBookInteractive';
import ProfitCalculator from './components/ProfitCalculator';
import StockTracker from './components/StockTracker';
import BenefitsAndChallenges from './components/BenefitsAndChallenges';
import QuizSection from './components/QuizSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LearningPath />
        <IntroductionSection />
        <ConceptsSection />
        <CashBookInteractive />
        <ProfitCalculator />
        <StockTracker />
        <BenefitsAndChallenges />
        <QuizSection />
      </main>
      <Footer />
    </>
  );
}
