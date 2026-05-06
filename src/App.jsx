import { Header } from './sections/Header.jsx';
import { Summary } from './sections/Summary.jsx';
import { SentimentComparison } from './sections/SentimentComparison.jsx';

export default function App() {
  return (
    <div className="mx-auto max-w-[1180px] px-10 py-12">
      <Header />
      <Summary />
      <SentimentComparison />
    </div>
  );
}
