/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#note": HTMLInputElement;
  readonly "#date": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#notes": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface ReminderRecord { readonly n:string; readonly d:string; }
