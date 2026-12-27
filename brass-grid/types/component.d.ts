/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#cols": HTMLInputElement;
  readonly "#rows": HTMLInputElement;
  readonly "#grid": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface ObservedGrid { readonly columns:number; readonly rows:number; readonly cells:number; }
