import { Header } from './sections/Header.jsx';
import { Summary } from './sections/Summary.jsx';
import { SentimentComparison } from './sections/SentimentComparison.jsx';
import { CampaignActivity } from './sections/CampaignActivity.jsx';
import { Objections } from './sections/Objections.jsx';
import { WhatsNext } from './sections/WhatsNext.jsx';
import { Footer } from './sections/Footer.jsx';

export default function App() {
  return (
    <div className="mx-auto max-w-[1180px] px-10 py-12">
      <Header />
      <Summary />
      <SentimentComparison />
      <CampaignActivity />
      <section className="grid grid-cols-5 gap-4 mb-10">
        <Objections />
        <WhatsNext />
      </section>
      <Footer />
    </div>
  );
}
