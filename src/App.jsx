import { Header } from './sections/Header.jsx';
import { Summary } from './sections/Summary.jsx';

export default function App() {
  return (
    <div className="mx-auto max-w-[1180px] px-10 py-12">
      <Header />
      <Summary />
    </div>
  );
}
