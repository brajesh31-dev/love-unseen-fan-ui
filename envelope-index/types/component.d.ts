/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#folder": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#view": HTMLSelectElement;
  readonly "#envelopes": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
