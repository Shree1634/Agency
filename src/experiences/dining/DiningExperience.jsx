import DiningHero from './DiningHero';
import DiningServices from './DiningServices';
import DiningWhyUs from './DiningWhyUs';
import DiningProcess from './DiningProcess';
import DiningAbout from './DiningAbout';
import {
  DiningClosingCta,
  DiningContact,
  DiningFooter,
} from './DiningContactFooter';

export default function DiningExperience({ onNavigate }) {
  return (
    <div className="exp-dining">
      <main>
        <DiningHero />
        <div className="d-hairline-divider" aria-hidden="true" />
        <DiningServices />
        <DiningWhyUs />
        <DiningProcess />
        <DiningAbout />
        <DiningClosingCta onNavigate={onNavigate} />
        <DiningContact />
      </main>
      <DiningFooter onNavigate={onNavigate} />
    </div>
  );
}
