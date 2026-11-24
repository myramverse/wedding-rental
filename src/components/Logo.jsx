// لوجو المتجر: قوس (باب القاعة) وجواه خاتم بفص ألماس.
// القوس والخاتم بلون النص الحالي (currentColor) والفص بالدهبي،
// فاللوجو بيبان كويس على الخلفية الفاتحة والداكنة.
export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M10 42V22a14 14 0 0 1 28 0v20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M6 42h36" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="24" cy="32" r="6.5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M24 16.5l3.4 4.3-3.4 4.3-3.4-4.3z" fill="var(--logo-gem, var(--champagne))" />
    </svg>
  );
}
