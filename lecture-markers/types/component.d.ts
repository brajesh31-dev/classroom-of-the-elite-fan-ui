/** Type-only native DOM selectors and observed state; no runtime API. */
export interface ChapterSelectors {
  readonly "#note": HTMLInputElement;
  readonly "#topic": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#view": HTMLSelectElement;
  readonly "#notes": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
export interface LectureRecord { readonly n:string; readonly t:"Art"|"Literature"|"Math"; readonly done:boolean; }
