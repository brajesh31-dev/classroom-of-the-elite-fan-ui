/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#left": HTMLInputElement;
  readonly "#right": HTMLInputElement;
  readonly "#split": HTMLInputElement;
  readonly "#swatch": HTMLDivElement;
  readonly "#ratio": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface SwatchState { readonly left:string; readonly right:string; readonly leftShare:number; readonly rightShare:number; }
