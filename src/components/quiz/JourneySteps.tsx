import { forwardRef, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Camera, Check, Clock3, FileText, ImageUp, Info, Mail, RefreshCw, RotateCcw } from 'lucide-react';
import { PHOTO_ACCEPT, PHOTO_PROMPTS, PHOTO_TYPES, isValidEmail } from '../../data/quiz';
import { PRICE } from '../../data/pricing';
import type { QuizContact } from '../../types/quiz';
import { photoStore, usePhotos } from './photoStore';

/* ----------------------------- Contact ----------------------------- */

interface ContactScreenProps {
  contact: QuizContact;
  showErrors: boolean;
  onChange: (patch: Partial<QuizContact>) => void;
  onReview: () => void;
  onSubmit: () => void;
}

/** "Where should we send your style guide?" — between the phases. */
export const ContactScreen = forwardRef<HTMLHeadingElement, ContactScreenProps>(function ContactScreen(
  { contact, showErrors, onChange, onReview, onSubmit },
  ref
) {
  const nameError = showErrors && !contact.firstName.trim() ? 'Enter your first name.' : '';
  const emailError = showErrors && !isValidEmail(contact.email) ? 'Enter a valid email address.' : '';
  return (
    <form
      className="qz-screen qz-screen--fwd qz-stage"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <div className="qz-head">
        <p className="qz-eyebrow">Your details</p>
        <h2 className="qz-title" ref={ref} tabIndex={-1}>
          Where should we send your style guide?
        </h2>
        <p className="qz-helper">
          We’ll email you a link to return anytime and access your guide. Aatheia delivers within
          48 hours after successful payment and submission of all required answers and photos.
        </p>
      </div>

      <div className="qz-form">
        <label className="qz-textfield">
          <span>First name</span>
          <input
            type="text"
            name="firstName"
            autoComplete="given-name"
            required
            maxLength={80}
            value={contact.firstName}
            aria-invalid={Boolean(nameError)}
            onChange={(e) => onChange({ firstName: e.target.value })}
          />
          {nameError && <em role="alert">{nameError}</em>}
        </label>
        <label className="qz-textfield">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={254}
            value={contact.email}
            aria-invalid={Boolean(emailError)}
            onChange={(e) => onChange({ email: e.target.value })}
          />
          {emailError && <em role="alert">{emailError}</em>}
        </label>
        <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
      </div>

      <button type="button" className="btn-link qz-review-link" onClick={onReview}>
        Review or edit your answers
      </button>
    </form>
  );
});

/* ------------------------------ Offer ------------------------------ */

interface OfferScreenProps {
  onPreviewNext: () => void;
}

/** "The best version of you awaits." — the offer and checkout. */
export const OfferScreen = forwardRef<HTMLHeadingElement, OfferScreenProps>(function OfferScreen(
  { onPreviewNext },
  ref
) {
  return (
    <div className="qz-screen qz-screen--fwd qz-stage">
      <div className="qz-head">
        <p className="qz-eyebrow">Your style guide</p>
        <h2 className="qz-title" ref={ref} tabIndex={-1}>
          The best version of you awaits.
        </h2>
      </div>

      <div className="qz-rcpt">
        <ul className="qz-rcpt__lines">
          <li>
            <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Guide</span>
            <b>Personalised digital PDF, eight chapters</b>
          </li>
          <li>
            <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Includes</span>
            <b>One free revision</b>
          </li>
          <li>
            <Clock3 size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Delivery</span>
            <b>Within 48 hours after payment and complete answers/photos</b>
          </li>
        </ul>
        <div className="qz-rcpt__total">
          <span>Total · one-time</span>
          <b>{PRICE.label}</b>
          <small>{PRICE.currency} · No subscription</small>
        </div>
      </div>

      <p className="qz-callout qz-callout--warn" role="note">
        <Info size={16} strokeWidth={1.5} aria-hidden="true" />
        <span>
          Checkout is not connected yet, so no payment can be taken in this preview. You can still
          preview the photo and remaining-details steps.
        </span>
      </p>

      <div className="qz-stage__acts">
        <button type="button" className="btn" disabled>
          Pay {PRICE.label} (not connected)
        </button>
        <button type="button" className="btn-link qz-stage__preview" onClick={onPreviewNext}>
          Preview the next steps (no payment taken)
        </button>
      </div>
    </div>
  );
});

/* ------------------------------ Photos ----------------------------- */

const MAX_PHOTO_BYTES = 15 * 1024 * 1024;

interface PhotoStepProps {
  index: number;
  error: string | null;
  onError: (message: string | null) => void;
  onJump: (index: number) => void;
}

/** One guided photo: take or upload, preview, confirm or replace. */
export const PhotoStep = forwardRef<HTMLHeadingElement, PhotoStepProps>(function PhotoStep(
  { index, error, onError, onJump },
  ref
) {
  const prompt = PHOTO_PROMPTS[index];
  const photos = usePhotos();
  const photo = photos[prompt.id];
  const uploadRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!PHOTO_TYPES.includes(file.type)) {
      onError('Use a JPEG, PNG or WebP photo.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      onError('This photo is larger than 15 MB. Try a smaller one.');
      return;
    }
    onError(null);
    photoStore.set(prompt.id, file);
  };

  return (
    <div className="qz-screen qz-screen--fwd qz-stage qz-photo" key={prompt.id}>
      <div className="qz-head">
        <p className="qz-eyebrow">
          Photo {prompt.number} of {String(PHOTO_PROMPTS.length).padStart(2, '0')}
        </p>
        <h2 className="qz-title" ref={ref} tabIndex={-1}>
          {prompt.title}
        </h2>
        <p className="qz-helper">{prompt.instruction}</p>
      </div>

      <ol className="qz-photo__dots" aria-label="Photo steps">
        {PHOTO_PROMPTS.map((p, i) => {
          const done = photos[p.id]?.confirmed;
          return (
            <li key={p.id}>
              <button
                type="button"
                className={`${i === index ? 'is-current' : ''}${done ? ' is-done' : ''}`}
                aria-label={`${p.number} ${p.title}${done ? ', confirmed' : ''}`}
                aria-current={i === index ? 'step' : undefined}
                disabled={!done && i > index && !PHOTO_PROMPTS.slice(0, i).every((q) => photos[q.id]?.confirmed)}
                onClick={() => onJump(i)}
              >
                {done ? <Check size={12} aria-hidden="true" /> : p.number}
              </button>
            </li>
          );
        })}
      </ol>

      <input ref={uploadRef} type="file" accept={PHOTO_ACCEPT} hidden onChange={onFile} />
      <input ref={cameraRef} type="file" accept={PHOTO_ACCEPT} capture={prompt.capture} hidden onChange={onFile} />

      {photo ? (
        <figure className={`qz-photo__preview${photo.confirmed ? ' is-confirmed' : ''}`}>
          <img src={photo.url} alt={`Your photo: ${prompt.title}`} />
          {photo.confirmed && (
            <figcaption>
              <Check size={14} aria-hidden="true" /> Confirmed
            </figcaption>
          )}
        </figure>
      ) : (
        <div className="qz-photo__drop">
          <span className="qz-photo__icon" aria-hidden="true">
            <Camera size={22} strokeWidth={1.4} />
          </span>
          <p>JPEG, PNG or WebP</p>
        </div>
      )}

      <p className="qz-photo__error" role="alert">
        {error ?? ''}
      </p>

      <div className="qz-photo__acts">
        {!photo && (
          <>
            <button type="button" className="btn" onClick={() => cameraRef.current?.click()}>
              <Camera size={16} aria-hidden="true" /> Take a photo
            </button>
            <button type="button" className="btn btn--outline" onClick={() => uploadRef.current?.click()}>
              <ImageUp size={16} aria-hidden="true" /> Upload a photo
            </button>
          </>
        )}
        {photo && !photo.confirmed && (
          <>
            <button type="button" className="btn" onClick={() => photoStore.confirm(prompt.id)}>
              <Check size={16} aria-hidden="true" /> Confirm photo
            </button>
            <button type="button" className="btn btn--outline" onClick={() => uploadRef.current?.click()}>
              <RefreshCw size={16} aria-hidden="true" /> Replace
            </button>
          </>
        )}
        {photo?.confirmed && (
          <button type="button" className="btn btn--outline" onClick={() => uploadRef.current?.click()}>
            <RefreshCw size={16} aria-hidden="true" /> Replace photo
          </button>
        )}
      </div>

      <p className="qz-photo__note">
        Photos stay on this device in this preview. Nothing is uploaded or stored.
      </p>
    </div>
  );
});

/* --------------------------- Final review --------------------------- */

interface DeliveryPanelProps {
  contact: QuizContact;
  onChange: (patch: Partial<QuizContact>) => void;
  onEditPhoto: (index: number) => void;
}

/** Delivery email (+ optional additional email) and the seven photos. */
export function DeliveryPanel({ contact, onChange, onEditPhoto }: DeliveryPanelProps) {
  const photos = usePhotos();
  const [editing, setEditing] = useState(false);
  const [draftEmail, setDraftEmail] = useState(contact.email);
  const [draftExtra, setDraftExtra] = useState(contact.extraEmail);
  const [tried, setTried] = useState(false);

  const emailOk = isValidEmail(draftEmail);
  const extraOk = !draftExtra.trim() || isValidEmail(draftExtra);

  return (
    <>
      <section className="qz-deliver" aria-labelledby="qz-deliver-title">
        <h3 id="qz-deliver-title" className="qz-answers__title">
          Delivery
        </h3>
        {!editing ? (
          <>
            <ul className="qz-deliver__list">
              <li>
                <Mail size={15} aria-hidden="true" />
                <span>{contact.email}</span>
              </li>
              {contact.extraEmail && (
                <li>
                  <Mail size={15} aria-hidden="true" />
                  <span>{contact.extraEmail}</span>
                </li>
              )}
            </ul>
            <button
              type="button"
              className="btn-link"
              onClick={() => {
                setDraftEmail(contact.email);
                setDraftExtra(contact.extraEmail);
                setTried(false);
                setEditing(true);
              }}
            >
              Add or change delivery email
            </button>
          </>
        ) : (
          <div className="qz-form">
            <label className="qz-textfield">
              <span>Delivery email</span>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={draftEmail}
                aria-invalid={tried && !emailOk}
                onChange={(e) => setDraftEmail(e.target.value)}
              />
              {tried && !emailOk && <em role="alert">Enter a valid email address.</em>}
            </label>
            <label className="qz-textfield">
              <span>Additional delivery email</span>
              <input
                type="email"
                inputMode="email"
                autoComplete="off"
                value={draftExtra}
                aria-invalid={tried && !extraOk}
                onChange={(e) => setDraftExtra(e.target.value)}
              />
              {tried && !extraOk && <em role="alert">Enter a valid email address.</em>}
            </label>
            <div className="qz-deliver__acts">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setTried(true);
                  if (!emailOk || !extraOk) return;
                  onChange({ email: draftEmail.trim(), extraEmail: draftExtra.trim() });
                  setEditing(false);
                }}
              >
                Confirm
              </button>
              <button type="button" className="btn btn--outline" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="qz-answers" aria-labelledby="qz-photos-title">
        <h3 id="qz-photos-title" className="qz-answers__title">
          Your photos
        </h3>
        <ul className="qz-thumbs">
          {PHOTO_PROMPTS.map((p, i) => {
            const ph = photos[p.id];
            return (
              <li key={p.id}>
                <button type="button" onClick={() => onEditPhoto(i)} aria-label={`Change photo ${p.number}: ${p.title}`}>
                  {ph?.confirmed ? <img src={ph.url} alt="" /> : <span className="qz-thumbs__missing">Missing</span>}
                  <span className="qz-thumbs__label">{p.number}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

/* ---------------------------- Submitted ---------------------------- */

interface SubmittedScreenProps {
  firstName: string;
  onClose: () => void;
}

/** Shown after "Submit for review". No backend exists yet, so nothing is sent. */
export const SubmittedScreen = forwardRef<HTMLHeadingElement, SubmittedScreenProps>(function SubmittedScreen(
  { firstName, onClose },
  ref
) {
  return (
    <div className="qz-screen qz-screen--fwd qz-stage qz-done">
      <span className="qz-done__mark" aria-hidden="true">
        <Check size={22} />
      </span>
      <div className="qz-head">
        <p className="qz-eyebrow">Preview complete</p>
        <h2 className="qz-title" ref={ref} tabIndex={-1}>
          {firstName ? `Thank you, ${firstName}.` : 'Thank you.'}
        </h2>
        <p className="qz-helper">
          This preview is not connected to Aatheia’s review system yet, so nothing has been sent
          and no order exists. Your answers stay in this browser tab.
        </p>
      </div>
      <div className="qz-stage__acts">
        <button type="button" className="btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
});
