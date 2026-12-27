/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLSelectElement;
  readonly "#badge": HTMLSelectElement;
  readonly "#assign": HTMLButtonElement;
  readonly "#badges": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
