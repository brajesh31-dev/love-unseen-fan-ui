/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#station": HTMLSelectElement;
  readonly "#floor": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
