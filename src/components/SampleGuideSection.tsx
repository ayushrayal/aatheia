import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MIRA_SAMPLE_PAGES } from '../data/sampleGuide';

export function SampleGuideSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const totalPages = MIRA_SAMPLE_PAGES.length;
  const page = MIRA_SAMPLE_PAGES[currentIndex];

  const goToPage = (nextIndex: number) => {
    setCurrentIndex(Math.max(0, Math.min(totalPages - 1, nextIndex)));
  };

  // Preload adjacent pages for instant page turns
  useEffect(() => {
    [currentIndex - 1, currentIndex + 1].forEach((idx) => {
      if (idx >= 0 && idx < totalPages) {
        const img = new Image();
        img.src = MIRA_SAMPLE_PAGES[idx].src;
      }
    });
  }, [currentIndex, totalPages]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      goToPage(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      goToPage(currentIndex + 1);
    }
  };

  const displayTitle = currentIndex === 0 ? 'Mira’s Style Reading' : page.title;

  return (
    <section
      className="bt"
      id="sample"
      ref={sectionRef}
      onKeyDown={handleKeyDown}
    >
      <div className="w">
        <div className="eb">THE GUIDE · APPROVED 29-PAGE PDF</div>
        <h2 className="h h2 rv">
          A guide worth <em>keeping.</em>
        </h2>
        <p className="sample-reader-intro">
          Turn through Mira’s complete sample guide, one original PDF page at a time.
        </p>

        <div className="sample-reader" id="sampleReader">
          <div className="sample-reader-page">
            <img
              alt={page.alt}
              loading="eager"
              src={page.src}
            />
            <div className="sample-reader-controls">
              <button
                aria-label="Previous PDF page"
                className="btn-icon"
                disabled={currentIndex === 0}
                type="button"
                onClick={() => goToPage(currentIndex - 1)}
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                aria-label="Next PDF page"
                className="btn-icon"
                disabled={currentIndex === totalPages - 1}
                type="button"
                onClick={() => goToPage(currentIndex + 1)}
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <span aria-live="polite" className="sample-reader-count">
                Page {page.pageNumber} of {totalPages}
              </span>
            </div>
          </div>

          <div className="sample-reader-side">
            <div className="eb">FICTIONAL SAMPLE / WOMENSWEAR</div>
            <h3>{displayTitle}</h3>
            <p>{page.title}</p>
            <p className="sample-reader-note">
              This is the approved illustrative sample PDF. It is a fictional example, not
              a real customer report or a promised result.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
