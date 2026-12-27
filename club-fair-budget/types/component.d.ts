/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#amount": HTMLSelectElement;
  readonly "#clubs": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#receipts": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface BudgetState { readonly allocations:readonly number[]; readonly total:number; readonly remaining:number; }
