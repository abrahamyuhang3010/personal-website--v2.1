type LegacyMediaQueryList = MediaQueryList & {
  addListener?: (listener: (event: MediaQueryListEvent) => void) => void;
  removeListener?: (listener: (event: MediaQueryListEvent) => void) => void;
};

export function listenToMediaQuery(
  mediaQuery: MediaQueryList,
  listener: () => void
) {
  const query = mediaQuery as LegacyMediaQueryList;
  const handler = () => listener();

  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }

  if (typeof query.addListener === "function") {
    query.addListener(handler);
    return () => query.removeListener?.(handler);
  }

  return () => undefined;
}
