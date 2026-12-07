import { useEffect, useState } from 'react';

interface StickyMobileCtaProps {
  onOpenQuiz: () => void;
}

export function StickyMobileCta({ onOpenQuiz }: StickyMobileCtaProps) {
  const [pastHero, setPastHero] = useState(false);
  const [overGuide, setOverGuide] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Step aside while interactive content or another quiz button is on screen,
  // so the bar never covers visuals, controls or copy, and never doubles up.
  useEffect(() => {
    const targets = [
      document.querySelector('#inside .xs')?.parentElement,
      document.querySelector('#visual-direction .sc'),
      // Sections with their own controls or quiz button
      document.querySelector('#sample .sg__controls'),
      document.querySelector('#price .pr__cta'),
      document.querySelector('#quiz-intro .btn'),
      document.querySelector('.fc'),
      document.querySelector('footer.ft'),
    ].filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length || typeof IntersectionObserver === 'undefined') return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setOverGuide(visible.size > 0);
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`mob${pastHero && !overGuide ? ' on' : ''}`}>
      <button type="button" className="btn" onClick={onOpenQuiz}>
        Start your style quiz
      </button>
    </div>
  );
}
