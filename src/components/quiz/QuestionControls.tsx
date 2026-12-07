import { useState } from 'react';
import type { FocusEvent, KeyboardEvent } from 'react';
import { Check, X } from 'lucide-react';
import {
  COLOUR_STUDIES,
  MEASUREMENT_UNITS,
  REGION_KEYS,
  SCREEN_COMPANIONS,
  convertMeasurement,
  getOptionImageKey,
  getPathOptionArtwork,
  getQuestion,
  getVisibleOptions,
  isValidMeasurement,
  optionImageSrc,
  optionLabel,
  usesPictureOptions,
} from '../../data/quiz';
import type {
  MeasurementAnswer,
  QuizAnswers,
  QuizAnswerValue,
  QuizPath,
  RegionMapAnswer,
} from '../../types/quiz';

interface QuestionControlsProps {
  screenId: string;
  answers: QuizAnswers;
  path: QuizPath | null;
  labelledBy: string;
  onToggle: (questionId: string, value: string) => void;
  onSetValue: (questionId: string, value: QuizAnswerValue | undefined) => void;
  onSubmit: () => void;
}

const GROUP_TITLES = { sleeves: 'Sleeves', neck: 'Necklines', length: 'Lengths' } as const;

/** Keep a focused field visible above the on-screen keyboard. */
function revealOnFocus(e: FocusEvent<HTMLElement>) {
  const el = e.currentTarget;
  window.setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 280);
}

function submitOnEnter(onSubmit: () => void) {
  return (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSubmit();
    }
  };
}

/** Arrow keys move between options in a single-choice group (as on the reference site). */
function handleRadioArrows(e: KeyboardEvent<HTMLDivElement>) {
  if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
  const target = e.target as HTMLElement;
  if (target.getAttribute('role') !== 'radio') return;
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role=radio]')];
  const delta = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : -1;
  e.preventDefault();
  items[(items.indexOf(target) + delta + items.length) % items.length]?.focus();
}

/** Renders the answer controls for one quiz screen. */
export function QuestionControls(props: QuestionControlsProps) {
  const { screenId, answers, path, labelledBy, onToggle, onSetValue, onSubmit } = props;
  const q = getQuestion(screenId);

  if (q.kind === 'age') {
    return <AgeInput value={answers[q.id]} onChange={(v) => onSetValue(q.id, v)} onSubmit={onSubmit} />;
  }
  if (q.kind === 'measurement') {
    return (
      <MeasurementInput
        questionId={q.id}
        value={answers[q.id]}
        onChange={(v) => onSetValue(q.id, v)}
        onSubmit={onSubmit}
      />
    );
  }
  if (q.kind === 'region_map') {
    return (
      <RegionMap
        options={getVisibleOptions(q.id, answers)}
        value={answers[q.id] as RegionMapAnswer | undefined}
        onChange={(v) => onSetValue(q.id, v)}
      />
    );
  }

  // Tops and bottoms share one screen (G01M + G02M, G01W + G02W).
  const companion = SCREEN_COMPANIONS[screenId];
  if (companion) {
    return (
      <>
        <div className="qz-group" role="group" aria-labelledby="qz-group-tops">
          <h3 className="qz-group__title" id="qz-group-tops">
            Tops &amp; layers
          </h3>
          <OptionSet
            questionId={q.id}
            answers={answers}
            path={path}
            labelledBy="qz-group-tops"
            onToggle={onToggle}
          />
        </div>
        <div className="qz-group" role="group" aria-labelledby="qz-group-bottoms">
          <h3 className="qz-group__title" id="qz-group-bottoms">
            Bottoms &amp; one-pieces
          </h3>
          <OptionSet
            questionId={companion}
            answers={answers}
            path={path}
            labelledBy="qz-group-bottoms"
            onToggle={onToggle}
          />
        </div>
      </>
    );
  }

  if (q.groups) {
    return (
      <>
        {Object.entries(q.groups).map(([group, values]) => {
          const titleId = `qz-group-${group}`;
          return (
            <div key={group} className="qz-group" role="group" aria-labelledby={titleId}>
              <h3 className="qz-group__title" id={titleId}>
                {GROUP_TITLES[group as keyof typeof GROUP_TITLES]}
              </h3>
              <OptionSet
                questionId={q.id}
                answers={answers}
                path={path}
                labelledBy={titleId}
                onToggle={onToggle}
                only={values}
              />
            </div>
          );
        })}
      </>
    );
  }

  return (
    <OptionSet
      questionId={q.id}
      answers={answers}
      path={path}
      labelledBy={labelledBy}
      onToggle={onToggle}
    />
  );
}

/* --------------------------- Choice options --------------------------- */

interface OptionSetProps {
  questionId: string;
  answers: QuizAnswers;
  path: QuizPath | null;
  labelledBy: string;
  onToggle: (questionId: string, value: string) => void;
  /** Restrict to a subset of options (coverage groups). */
  only?: string[];
}

function Mark({ kind, checked }: { kind: 'radio' | 'check' | 'exclude'; checked: boolean }) {
  return (
    <span className={`qz-mark qz-mark--${kind}${checked ? ' is-on' : ''}`} aria-hidden="true">
      {checked && kind === 'check' && <Check size={14} strokeWidth={2.5} />}
      {checked && kind === 'exclude' && <X size={14} strokeWidth={2.5} />}
    </span>
  );
}

function OptionSet({ questionId, answers, path, labelledBy, onToggle, only }: OptionSetProps) {
  const q = getQuestion(questionId);
  const visible = getVisibleOptions(questionId, answers);
  const options = only ? visible.filter((v) => only.includes(v)) : visible;
  const current = answers[questionId];
  const selected = Array.isArray(current) ? current : [];
  const isMulti = q.kind !== 'single';
  // "Not sure" on an exclusion question is an answer, not an exclusion.
  const excludes = (v: string) => q.exclusion && v !== 'Not sure';
  const markKind = (v: string) => (excludes(v) ? 'exclude' : isMulti ? 'check' : 'radio');
  const role = isMulti ? 'checkbox' : 'radio';
  // Single choice: one tab stop for the group, arrows move inside it.
  const tabStop = (checked: boolean, index: number) =>
    isMulti ? 0 : selected.length ? (checked ? 0 : -1) : index === 0 ? 0 : -1;

  const groupProps = {
    role: isMulti ? 'group' : 'radiogroup',
    'aria-labelledby': labelledBy,
    onKeyDown: isMulti ? undefined : handleRadioArrows,
  };

  if (usesPictureOptions(questionId)) {
    const isPath = questionId === 'S01';
    return (
      <div className={`qz-pics${isPath ? ' qz-pics--path' : ''}`} {...groupProps}>
        {options.map((value, index) => {
          const checked = selected.includes(value);
          const label = optionLabel(questionId, value);
          const visual = <OptionVisual questionId={questionId} value={value} path={path} />;
          const hasVisual = hasOptionVisual(questionId, value, path);
          const classes = [
            'qz-pic',
            hasVisual ? '' : 'qz-pic--word',
            checked ? 'is-selected' : '',
            checked && excludes(value) ? 'is-excluded' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <button
              key={value}
              type="button"
              className={classes}
              role={role}
              aria-checked={checked}
              tabIndex={tabStop(checked, index)}
              onClick={() => onToggle(questionId, value)}
            >
              {hasVisual && <span className="qz-pic__media">{visual}</span>}
              <span className="qz-pic__label">
                <span>{label}</span>
                {checked && excludes(value) && <span className="qz-tag">Excluded</span>}
              </span>
              <Mark kind={markKind(value)} checked={checked} />
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`qz-list${options.length > 4 ? ' qz-list--2col' : ''}`} {...groupProps}>
      {options.map((value, index) => {
        const checked = selected.includes(value);
        return (
          <button
            key={value}
            type="button"
            className={`qz-option${checked ? ' is-selected' : ''}${
              checked && excludes(value) ? ' is-excluded' : ''
            }`}
            role={role}
            aria-checked={checked}
            tabIndex={tabStop(checked, index)}
            onClick={() => onToggle(questionId, value)}
          >
            <span className="qz-option__label">{optionLabel(questionId, value)}</span>
            {checked && excludes(value) && <span className="qz-tag">Excluded</span>}
            <Mark kind={markKind(value)} checked={checked} />
          </button>
        );
      })}
    </div>
  );
}

/** Whether a picture option has artwork (otherwise it is shown as a text tile). */
function hasOptionVisual(questionId: string, value: string, path: QuizPath | null): boolean {
  if (questionId === 'S01') return true;
  if (questionId === 'C08') return Boolean(COLOUR_STUDIES[value]);
  return getOptionImageKey(questionId, value, path) !== null;
}

/** Photo, colour study or path artwork for a picture option. */
function OptionVisual({
  questionId,
  value,
  path,
}: {
  questionId: string;
  value: string;
  path: QuizPath | null;
}) {
  const [failed, setFailed] = useState(false);

  if (questionId === 'S01') {
    const art = getPathOptionArtwork(value);
    return (
      <i
        className="qz-half-art"
        aria-hidden="true"
        style={{ backgroundImage: `url("${art.src}")`, backgroundPosition: `${art.crop} top` }}
      />
    );
  }

  if (questionId === 'C08') {
    const study = COLOUR_STUDIES[value];
    return study ? (
      <i className="qz-study" aria-hidden="true" style={{ background: study.background }}>
        {study.colors.map((c) => (
          <b key={c} style={{ background: c }} />
        ))}
      </i>
    ) : null;
  }

  const key = getOptionImageKey(questionId, value, path);
  if (!key) return null;
  if (failed) return <i className="qz-missing" aria-hidden="true" />;
  return (
    <img
      src={optionImageSrc(key)}
      alt=""
      loading="lazy"
      decoding="async"
      data-image-key={key}
      onError={() => setFailed(true)}
    />
  );
}

/* ------------------------------- Age ------------------------------- */

function AgeInput({
  value,
  onChange,
  onSubmit,
}: {
  value: QuizAnswerValue | undefined;
  onChange: (v: number | undefined) => void;
  onSubmit: () => void;
}) {
  const [raw, setRaw] = useState(typeof value === 'number' ? String(value) : '');

  return (
    <div className="qz-field">
      <label className="qz-field__label" htmlFor="qz-age">
        Age in years
      </label>
      <div className="qz-input">
        <input
          id="qz-age"
          type="number"
          inputMode="numeric"
          pattern="[0-9]*"
          min={0}
          step={1}
          required
          autoComplete="off"
          aria-describedby="qz-age-help"
          value={raw}
          onFocus={revealOnFocus}
          onKeyDown={submitOnEnter(onSubmit)}
          onChange={(e) => {
            const next = e.target.value;
            setRaw(next);
            const n = Number(next);
            onChange(/^\d+$/.test(next.trim()) && Number.isSafeInteger(n) ? n : undefined);
          }}
        />
        <span className="qz-input__suffix" aria-hidden="true">
          years
        </span>
      </div>
      <small className="qz-field__help" id="qz-age-help">
        Required. Enter your age in whole years.
      </small>
    </div>
  );
}

/* ---------------------------- Measurement ---------------------------- */

function MeasurementInput({
  questionId,
  value,
  onChange,
  onSubmit,
}: {
  questionId: string;
  value: QuizAnswerValue | undefined;
  onChange: (v: MeasurementAnswer | undefined) => void;
  onSubmit: () => void;
}) {
  const units = MEASUREMENT_UNITS[questionId];
  const saved = isValidMeasurement(questionId, value) ? value : null;
  const [amount, setAmount] = useState(saved ? String(saved.amount) : '');
  const [unit, setUnit] = useState<MeasurementAnswer['unit']>(saved?.unit ?? units[0]);
  const [feet, setFeet] = useState('');
  const [inches, setInches] = useState('');

  const commit = (nextAmount: string, nextUnit: MeasurementAnswer['unit']) => {
    const n = Number(nextAmount);
    const ok = /^\d+(\.\d{1,2})?$/.test(nextAmount.trim()) && n > 0 && n < 10000;
    onChange(ok ? { amount: n, unit: nextUnit } : undefined);
  };

  const commitFeet = (f: string, i: string) => {
    const fv = Number(f || 0);
    const iv = Number(i || 0);
    if ((f || i) && fv >= 0 && fv < 10 && iv >= 0 && iv < 12 && fv * 12 + iv > 0) {
      const total = fv * 12 + iv;
      setAmount(String(total));
      setUnit('in');
      onChange({ amount: total, unit: 'in' });
    }
  };

  const changeUnit = (nextUnit: MeasurementAnswer['unit']) => {
    if (nextUnit === unit) return;
    let nextAmount = amount;
    if (saved) {
      nextAmount = String(convertMeasurement(saved.amount, saved.unit, nextUnit));
      setAmount(nextAmount);
    }
    setUnit(nextUnit);
    commit(nextAmount, nextUnit);
  };

  return (
    <div className="qz-field">
      <label className="qz-field__label" htmlFor="qz-amount">
        {questionId === 'B01' ? 'Height' : 'Approximate weight'}
      </label>
      <div className="qz-measure">
        <div className="qz-input">
          <input
            id="qz-amount"
            type="number"
            inputMode="decimal"
            min={0.1}
            max={9999}
            step="any"
            autoComplete="off"
            value={amount}
            onFocus={revealOnFocus}
            onKeyDown={submitOnEnter(onSubmit)}
            onChange={(e) => {
              setAmount(e.target.value);
              commit(e.target.value, unit);
            }}
          />
          <span className="qz-input__suffix" aria-hidden="true">
            {unit}
          </span>
        </div>
        <div className="qz-seg" role="radiogroup" aria-label="Unit" onKeyDown={handleRadioArrows}>
          {units.map((u) => (
            <button
              key={u}
              type="button"
              role="radio"
              aria-checked={unit === u}
              tabIndex={unit === u ? 0 : -1}
              className={unit === u ? 'is-on' : ''}
              onClick={() => changeUnit(u)}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      {questionId === 'B01' && (
        <>
          <p className="qz-field__help">Or enter feet and inches below.</p>
          <div className="qz-feet">
            <label className="qz-field__mini">
              <span>Feet</span>
              <span className="qz-input">
                <input
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  min={0}
                  max={9}
                  value={feet}
                  onFocus={revealOnFocus}
                  onKeyDown={submitOnEnter(onSubmit)}
                  onChange={(e) => {
                    setFeet(e.target.value);
                    commitFeet(e.target.value, inches);
                  }}
                />
              </span>
            </label>
            <label className="qz-field__mini">
              <span>Inches</span>
              <span className="qz-input">
                <input
                  type="number"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  min={0}
                  max={11}
                  value={inches}
                  onFocus={revealOnFocus}
                  onKeyDown={submitOnEnter(onSubmit)}
                  onChange={(e) => {
                    setInches(e.target.value);
                    commitFeet(feet, e.target.value);
                  }}
                />
              </span>
            </label>
          </div>
        </>
      )}
    </div>
  );
}

/* ----------------------------- Region map ----------------------------- */

function RegionMap({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: RegionMapAnswer | undefined;
  onChange: (v: RegionMapAnswer | undefined) => void;
}) {
  const current = value ?? {};
  const set = (region: (typeof REGION_KEYS)[number], option: string) => {
    const next = { ...current };
    // Tapping the selected value again leaves the area unspecified.
    if (next[region] === option) delete next[region];
    else next[region] = option;
    onChange(Object.keys(next).length ? next : undefined);
  };

  return (
    <div className="qz-regions">
      {REGION_KEYS.map((region) => (
        <div key={region} className="qz-region">
          <div className="qz-region__head">
            <span className="qz-region__name" id={`qz-region-${region}`}>
              {region}
            </span>
            <span className="qz-region__state">{current[region] ?? 'Leave unspecified'}</span>
          </div>
          <div
            className="qz-pills"
            role="radiogroup"
            aria-labelledby={`qz-region-${region}`}
            onKeyDown={handleRadioArrows}
          >
            {options.map((o) => {
              const on = current[region] === o;
              return (
                <button
                  key={o}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  className={`qz-pill${on ? ' is-on' : ''}`}
                  onClick={() => set(region, o)}
                >
                  {o}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
