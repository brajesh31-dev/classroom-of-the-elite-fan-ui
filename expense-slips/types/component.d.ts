/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#item": HTMLInputElement;
  readonly "#points": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#slips": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface ExpenseRecord { readonly n:string; readonly v:number; }
