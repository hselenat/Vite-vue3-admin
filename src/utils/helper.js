export function isLocal() {
  return import.meta.env.VITE_IS_LOCAL === "true";
}
