/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#a": HTMLInputElement;
  readonly "#b": HTMLInputElement;
  readonly "#bars": HTMLDivElement;
  readonly "#difference": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface EstimateState { readonly a:number; readonly b:number; readonly difference:number; readonly outcome:"EQUAL"|"A LOWER"|"B LOWER"; }
