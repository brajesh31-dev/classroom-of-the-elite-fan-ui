/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#points": HTMLInputElement;
  readonly "#groups": HTMLInputElement;
  readonly "#shares": HTMLDivElement;
  readonly "#remain": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface ShareState { readonly points:number; readonly groups:number; readonly perGroup:number; readonly remainder:number; }
