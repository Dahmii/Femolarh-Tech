const PATHS = {
  iphone: (
    <>
      <rect x="8" y="3" width="8" height="18" rx="2.2" />
      <circle cx="12" cy="17.6" r="0.6" fill="currentColor" stroke="none" />
      <path d="M10.4 5h3.2" strokeLinecap="round" />
    </>
  ),
  samsung: (
    <>
      <rect x="7" y="4" width="10" height="16" rx="2" />
      <path d="M10 18.2h4" strokeLinecap="round" />
    </>
  ),
  laptop: (
    <>
      <rect x="5" y="5" width="14" height="9.5" rx="1.4" />
      <path d="M3 18.5h18l-1.6-3H4.6z" />
    </>
  ),
  accessories: (
    <>
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 4v2.4M12 17.6V20M4 12h2.4M17.6 12H20M6.5 6.5l1.7 1.7M15.8 15.8l1.7 1.7M6.5 17.5l1.7-1.7M15.8 8.2l1.7-1.7" strokeLinecap="round" />
    </>
  ),
  games: (
    <>
      <path d="M6.5 9.5h11a3 3 0 0 1 2.9 3.7l-.6 2.6a2.2 2.2 0 0 1-3.9.8l-1-1.3a1.6 1.6 0 0 0-1.3-.6h-3.2c-.5 0-1 .2-1.3.6l-1 1.3a2.2 2.2 0 0 1-3.9-.8l-.6-2.6a3 3 0 0 1 2.9-3.7Z" />
      <path d="M9.2 12.1v2.2M8.1 13.2h2.2" strokeLinecap="round" />
      <circle cx="16.3" cy="12.3" r="0.5" fill="currentColor" stroke="none" />
      <circle cx="17.6" cy="13.6" r="0.5" fill="currentColor" stroke="none" />
    </>
  ),
  audio: (
    <>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" strokeLinecap="round" />
      <rect x="3" y="13" width="4" height="5.5" rx="1.3" />
      <rect x="17" y="13" width="4" height="5.5" rx="1.3" />
    </>
  ),
  tablet: (
    <>
      <rect x="6" y="3.5" width="12" height="17" rx="2" />
      <path d="M11 18.2h2" strokeLinecap="round" />
    </>
  ),
  watch: (
    <>
      <rect x="8.3" y="8.3" width="7.4" height="7.4" rx="1.6" />
      <path d="M9.6 8.3l.7-3.1h3.4l.7 3.1M9.6 15.7l.7 3.1h3.4l.7-3.1" strokeLinecap="round" />
    </>
  ),
  all: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </>
  )
};

export default function CategoryIcon({ name, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name] || PATHS.all}
    </svg>
  );
}
