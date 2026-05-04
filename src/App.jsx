import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ParticleBackground } from './components/ParticleBackground';
import { PixelSpiralTransition } from './components/PixelSpiralTransition';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SimpleViewToggle } from './components/SimpleViewToggle';

const projects = [
  {
    title: 'Nova Banking App',
    description: 'Redesigned a mobile-first banking workflow to reduce onboarding drop-off and improve trust signals.',
    role: 'Lead Product Designer',
    tools: 'Figma, Maze, Notion',
  },
  {
    title: 'Pulse Health Platform',
    description: 'Created a scalable UX framework for a telehealth dashboard balancing patient clarity with clinician speed.',
    role: 'Senior UX Designer',
    tools: 'Figma, FigJam, Dovetail',
  },
  {
    title: 'Aria Commerce Suite',
    description: 'Defined interaction patterns and visual hierarchy for a B2B analytics portal with complex data views.',
    role: 'Product Designer',
    tools: 'Figma, Storybook, Miro',
  },
  {
    title: 'Orbit Travel Companion',
    description: 'Crafted a personalized trip-planning experience with adaptive recommendations and streamlined checkouts.',
    role: 'UX/UI Designer',
    tools: 'Adobe XD, Hotjar, Jira',
  },
  {
    title: 'Lumen Hiring Assistant',
    description: 'Designed an AI-assisted recruiting workflow that cut screening time while increasing candidate transparency.',
    role: 'Principal Product Designer',
    tools: 'Figma, Amplitude, Slack',
  },
];

export default function App() {
  const [simpleView, setSimpleView] = useState(false);

  return (
    <div className="app-shell">
      <ParticleBackground />
      <SimpleViewToggle simpleView={simpleView} setSimpleView={setSimpleView} />
      <HeroSection />
      <PixelSpiralTransition simpleView={simpleView} />
      <ProjectShowcase projects={projects} simpleView={simpleView} />
    </div>
  );
}
