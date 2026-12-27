/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#category": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#export": HTMLButtonElement;
  readonly "#labels": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface ExhibitLabel { readonly n:string; readonly c:"Art"|"Books"|"Music"; }
