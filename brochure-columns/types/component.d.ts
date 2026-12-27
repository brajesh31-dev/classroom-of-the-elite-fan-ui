/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#cols": HTMLSelectElement;
  readonly "#gap": HTMLInputElement;
  readonly "#brochure": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface ObservedColumns { readonly columns:"1"|"2"|"3"; readonly gutterPx:number; }
