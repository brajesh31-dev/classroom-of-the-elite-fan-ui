/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#shape": HTMLSelectElement;
  readonly "#color": HTMLInputElement;
  readonly "#initials": HTMLInputElement;
  readonly "#badge": SVGSVGElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export type Shape="Circle"|"Diamond"|"Square"; export interface EmblemState { readonly shape:Shape; readonly color:string; readonly initials:string; }
