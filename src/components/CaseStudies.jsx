import WorkCard from './WorkCard';
import Section from './Section';
import './CaseStudies.css';

const works = [
  {
    eyebrow: 'Banfield Veterinary Hospitals',
    title: 'Redesigning a package builder to increase conversions',
    description: "Banfield's Optimum Wellness Plans (OWP) drive the majority of the hospital chain's annual revenue. The online onboarding flow plays an important role in informing the users about the different plans available and helping them choose the one that's best for them.",
    thumbnail: '/Banfield/thumbnail.png',
    path: '/case-study/banfield',
    accent: '#FF3300',
  },
  {
    eyebrow: 'Mayo Clinic',
    title: 'Helping cancer patients and improving data accuracy',
    description: 'PRO-CTCAE is a comprehensive symptom-reporting tool, but its length and rigid format make accurate reporting difficult for cancer patients experiencing fatigue and cognitive strain.',
    thumbnail: '/Mayo/Mayo-thumbnail.png',
    path: '/case-study/mayo-clinic',
    accent: '#355878',
  },
  // {
  //   eyebrow: 'IREAP',
  //   title: 'Helping renewable energy professionals make better decisions',
  //   description: '',
  //   thumbnail: '',
  //   path: '/case-study/ireap',
  //   accent: '#7000FF',
  // },
  {
    eyebrow: 'ASU',
    title: 'Visualizing haptic signal data to enable analysis',
    description: 'A large-scale dataset of user-written descriptions for 256 vibrotactile haptic signals, turned into an interactive exploration tool for haptic designers, researchers, and developers.',
    thumbnail: '/HapViz/Header.png',
    path: '/case-study/hapviz',
    accent: '#000000',
  },
];

function CaseStudies() {
  return (
    <Section className="work section-reveal" id="work">
      <h2 className="work-heading fade-item">SELECTED WORK</h2>
      <hr className="work-rule fade-item" />
      <div className="work-grid fade-item">
        {works.map((item) => (
          <WorkCard key={item.title} {...item} />
        ))}
      </div>
    </Section>
  );
}

export default CaseStudies;

