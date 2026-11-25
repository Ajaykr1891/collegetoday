/** First focusable element on every page: lets keyboard users jump past the menu. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-navy-900 focus:shadow-lift"
    >
      Skip to main content
    </a>
  );
}
