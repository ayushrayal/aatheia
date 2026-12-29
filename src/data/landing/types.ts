/** Whose version of the page is showing. */
export type Who = 'him' | 'her';

export type GuideBookId = 'daniel' | 'cleo';

/** Inline CSS that may also carry the custom properties the crops use. */
export type StyleVars = React.CSSProperties & Record<`--${string}`, string | number>;

/** A bold label with a line of text under it. */
export interface Note {
  title: string;
  text: string;
}
