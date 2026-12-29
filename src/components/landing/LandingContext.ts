import { createContext, useContext } from 'react';
import type { Who } from '../../data/landing/types';
import type { PolicyKey } from '../../types';

export interface LandingContextValue {
  who: Who;
  setWho: (who: Who) => void;
  /** Visitor prefers reduced motion. */
  calm: boolean;
  /** Open the style quiz; `placement` names the button for analytics. */
  startQuiz: (placement: string) => void;
  /** Reopen the quiz where the visitor left off. */
  continueQuiz: () => void;
  openPolicy: (key: PolicyKey) => void;
  /** Show a guide page enlarged. */
  enlarge: (src: string, alt: string) => void;
  /** Quiz, policy, menu or enlarged page is open. */
  isCovered: boolean;
}

export const LandingContext = createContext<LandingContextValue | null>(null);

export function useLanding(): LandingContextValue {
  const value = useContext(LandingContext);
  if (!value) throw new Error('useLanding must be used inside LandingPage');
  return value;
}
