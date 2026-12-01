import './hospitality.css';
import HospitalityHero from './HospitalityHero';
import HospitalityServices from './HospitalityServices';
import HospitalityWhyUs from './HospitalityWhyUs';
import HospitalityProcess from './HospitalityProcess';
import HospitalityAbout from './HospitalityAbout';
import {
  HospitalityClosingCta,
  HospitalityContact,
  HospitalityFooter,
} from './HospitalityContactFooter';

export default function HospitalityExperience({ onNavigate }) {
  return (
    <div className="exp-hospitality">
      <HospitalityHero />
      <div className="h-hairline-divider" aria-hidden="true" />
      <HospitalityServices />
      <HospitalityWhyUs />
      <HospitalityProcess />
      <HospitalityAbout />
      <HospitalityClosingCta />
      <HospitalityContact />
      <HospitalityFooter onNavigate={onNavigate} />
    </div>
  );
}
