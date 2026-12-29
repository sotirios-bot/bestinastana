// Unit-test stand-ins for next/cache (the real ones need the Next.js runtime).
export const cacheLife = () => {};
export const cacheTag = () => {};
export const revalidateTag = () => {};
export const updateTag = () => {};
export const refresh = () => {};
export const unstable_cache = <T>(fn: T): T => fn;
