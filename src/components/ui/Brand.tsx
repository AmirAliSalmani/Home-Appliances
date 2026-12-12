import { KNOB_MARKUP, WORDMARK_PATH, WORDMARK_TRANSFORM } from "./brand-paths.generated";
import "./Brand.css";

/**
 * The shop's logo: the knob mark and the wordmark, drawn as outlines so it needs no font and no request.
 * Reading direction puts the mark on the right. The wordmark takes the text colour of its surroundings.
 */
export function Brand({ name, height = 36 }: { name: string; height?: number }) {
  return (
    <svg className="ds-brand" viewBox="0 0 166 48" height={height} width={(height * 166) / 48} role="img" aria-label={name}>
      <g transform="translate(118 0)" dangerouslySetInnerHTML={{ __html: KNOB_MARKUP }} />
      <path d={WORDMARK_PATH} transform={WORDMARK_TRANSFORM} fill="currentColor" />
    </svg>
  );
}
