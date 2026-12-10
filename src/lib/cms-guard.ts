/**
 * Local storage mode has no login, so the editor must never be reachable on a
 * deployed site. It is open in development, or when GitHub sign-in protects it.
 */
export const cmsAvailable = () => process.env.NODE_ENV !== "production" || Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO);
