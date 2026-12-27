/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#light": HTMLInputElement;
  readonly "#ink": HTMLSelectElement;
  readonly "#sheet": HTMLDivElement;
  readonly "#ratio": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
