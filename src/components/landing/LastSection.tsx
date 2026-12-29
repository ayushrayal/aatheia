import { useLayoutEffect, useRef } from 'react';
import { PEOPLE } from '../../data/landing/people';
import type { StyleVars } from '../../data/landing/types';
import { PRICE } from '../../data/pricing';
import { isWide } from '../../lib/landing/dom';
import { clamp, ease } from '../../lib/landing/math';
import { ScrollTrigger, gsap } from '../../lib/motion';
import { useLanding } from './LandingContext';
import { StartButton } from './shared';

/** Desktop: the person steps out of the picture and the wall is left for the visitor. */
export function LastSection() {
  const { who, calm } = useLanding();
  const person = PEOPLE[who];
  const after = person.stages[person.stages.length - 1];
  const rootRef = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  useLayoutEffect(() => {
    const fit = () => {
      const body = bodyRef.current;
      if (!body || !viewRef.current) return;
      const wide = isWide();
      const height = viewRef.current.clientHeight * (wide ? 0.86 : 0.7);
      body.style.height = `${height}px`;
      body.style.transform = `translateX(${window.innerWidth * (wide ? 0.66 : 0.56) - person.centre * height * person.ratio}px)`;
    };
    const draw = (v: number) => {
      progress.current = v;
      // Phones keep the person in the picture; there the words sit below the face.
      if (bodyRef.current) bodyRef.current.style.opacity = isWide() ? String(1 - clamp((v - 0.12) / 0.5)) : '1';
      gsap.set(copyRef.current, {
        autoAlpha: clamp((v - 0.42) / 0.22),
        y: 46 * (1 - ease(clamp((v - 0.42) / 0.3))),
      });
    };
    fit();
    draw(progress.current);
    const trigger = ScrollTrigger.create({
      trigger: rootRef.current,
      start: 'top 40%',
      end: 'bottom bottom',
      onUpdate: (self) => draw(calm ? Number(self.progress > 0.3) : self.progress),
      onRefresh: (self) => {
        fit();
        draw(calm ? Number(self.progress > 0.3) : self.progress);
      },
    });
    return () => trigger.kill();
  }, [person, calm]);

  return (
    <section className="lastwrap" id="last" data-wall ref={rootRef}>
      <div className="last" ref={viewRef}>
        <div className="panel">
          <div className="w" style={{ '--w': after.wall } as StyleVars} />
          <div className="body" style={{ aspectRatio: person.ratio }} ref={bodyRef}>
            <img loading="lazy" src={after.src} alt="" />
          </div>
        </div>
        <div className="shade" />
        <div className="wrap" ref={copyRef}>
          <h2>This spot is yours</h2>
          <div className="row">
            <StartButton placement="final" light />
            <span>
              <b style={{ fontWeight: 600 }}>{PRICE.label}</b>, one payment
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
