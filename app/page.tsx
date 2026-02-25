
import Homepage from './home/page';
import ScrollFix from './components/utils/ScrollFix'; 

export default function Home() {
  return (
    <main>
      <ScrollFix />
      <Homepage />
    </main>
  );
}