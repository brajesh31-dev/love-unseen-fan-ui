/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#done": HTMLButtonElement;
  readonly "#skip": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#prompt": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
