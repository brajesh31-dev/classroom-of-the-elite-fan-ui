/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#query": HTMLInputElement;
  readonly "#sort": HTMLSelectElement;
  readonly "#catalog": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface CatalogRecord { readonly title:string; readonly author:string; readonly code:string; }
