type P = { className?: string };
/* Lucide no longer ships brand marks, so the two we need are drawn here. */
export const Instagram = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".8" fill="currentColor" />
  </svg>
);
export const Facebook = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M14 8.5V6.8c0-.8.4-1.3 1.4-1.3H17V2.3C16.500 2.200 15.600 2 14.600 2 12 2 10.300 3.600 10.300 6.400v2.100H7.500V12h2.800v10H14V12h2.700l.5-3.500H14Z" />
  </svg>
);
