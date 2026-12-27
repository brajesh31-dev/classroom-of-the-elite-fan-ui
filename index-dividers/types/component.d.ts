/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#dividers": HTMLDivElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export type DividerName="Art"|"Books"|"Music"|"Language"; export type DividerOrder=readonly DividerName[];
