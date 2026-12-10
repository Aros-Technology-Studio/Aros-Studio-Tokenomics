import type { ComponentProps } from 'react';
import { getLook } from '../../lib/look';
import { HorizonHero } from '../horizon/horizon-hero';
import { SluiceHero } from './sluice-hero';

/** Page hero in whichever look is active (see lib/look.ts). */
export async function PageHero(props: ComponentProps<typeof HorizonHero>) {
  if ((await getLook()) === 'sluice') {
    return <SluiceHero kicker={props.kicker} headline={props.headline} body={props.body} actions={props.actions} />;
  }
  return <HorizonHero {...props} />;
}
