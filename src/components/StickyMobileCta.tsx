import { useEffect, useState } from 'react';

interface StickyMobileCtaProps {
  onOpenQuiz: () => void;
}

export function StickyMobileCta({ onOpenQuiz }: StickyMobileCtaProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.7);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`mob${visible ? ' on' : ''}`}>
      <button type="button" className="btn" onClick={onOpenQuiz}>
        Start your style quiz
      </button>
    </div>
  );
}
