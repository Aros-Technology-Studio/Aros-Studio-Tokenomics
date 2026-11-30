import { Stagger } from '@/core/motion';
import { Hero } from './components/hero';
import { PotGate } from './components/pot-gate';
import { Principles } from './components/principles';

export const Landing = () => (
  <Stagger>
    <Hero />
    <PotGate />
    <Principles />
  </Stagger>
);
