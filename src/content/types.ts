/** A bilingual string. `ne` is a draft: NEEDS NATIVE REVIEW. */
export type L = { readonly en: string; readonly ne: string };
export const l = (en: string, ne: string): L => ({ en, ne });

export type Localized<T> = T extends L
  ? string
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;
