/** A bilingual string, as the CMS stores it. */
export type L = { readonly en: string; readonly ne: string };

export type Localized<T> = T extends L
  ? string
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;
