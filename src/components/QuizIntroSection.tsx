import { ArrowRight } from 'lucide-react';
import { QUIZ_LENGTH_RANGE } from '../data/quiz';

interface QuizIntroSectionProps {
  onOpenQuiz: () => void;
}

export function QuizIntroSection({ onOpenQuiz }: QuizIntroSectionProps) {
  return (
    <section className="qs bt" id="quiz-intro">
      <div className="w">
        <div>
          <div className="eb">Start your style quiz</div>
          <h2 className="h h2 rv">
            Your style
            <br />
            <em>starts here.</em>
          </h2>
          <p className="lead" style={{ marginTop: 20 }}>
            Tell us a little about yourself. We’ll use your answers to shape a personal
            style direction.
          </p>
          <div className="qf3">
            <span>
              <b>
                {QUIZ_LENGTH_RANGE.min}–{QUIZ_LENGTH_RANGE.max}
              </b>
              questions
            </span>
            <span>
              <b>≈ 3 min</b>to complete
            </span>
            <span>
              <b>Free</b>to start
            </span>
          </div>
          <button type="button" className="btn" onClick={onOpenQuiz}>
            Start your style quiz <ArrowRight size={16} aria-hidden="true" />
          </button>
          <div className="pv">
            At the end you’ll see a summary of your answers and a first look at the
            direction your guide could take.
          </div>
        </div>

        <div className="col">
          <img alt="Woman in textured hairstyle and leather jacket" src="/assets/images/i4.jpg" />
          <img alt="Man in knit vest and white shirt" src="/assets/images/i2.jpg" />
        </div>
      </div>
    </section>
  );
}
