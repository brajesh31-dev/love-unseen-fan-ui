/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#genre": HTMLSelectElement;
  readonly "#unread": HTMLInputElement;
  readonly "#books": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
