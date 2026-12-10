// Renders the original PlumpKin wordmark matching Plumpkin_Logo.pdf & Toolkit v1.2 (#F46B17)
export default function PlumpkinLogo({ className = 'h-8 w-auto', decorative = false }) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 232 62"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        role={decorative ? 'presentation' : 'img'}
        aria-label={decorative ? undefined : 'PlumpKin'}
        aria-hidden={decorative ? 'true' : undefined}
      >
        <text
          x="2"
          y="46"
          fill="#F46B17"
          fontFamily="'Quicksand', 'Nunito', sans-serif"
          fontWeight="700"
          fontSize="46"
          letterSpacing="-0.5"
        >
          PlumpK
        </text>
        {/* Stem of 'i' + heart dot matching original PlumpKin mark */}
        <rect x="173" y="21" width="7.2" height="25.5" rx="3.6" fill="#F46B17" />
        <path
          d="M176.6 17.8C176.6 17.8 170.5 13.7 170.5 9.9C170.5 7.9 172.1 6.4 173.9 6.4C175.1 6.4 176.1 7.0 176.6 8.0C177.1 7.0 178.1 6.4 179.3 6.4C181.1 6.4 182.7 7.9 182.7 9.9C182.7 13.7 176.6 17.8 176.6 17.8Z"
          fill="#F46B17"
        />
        <text
          x="186"
          y="46"
          fill="#F46B17"
          fontFamily="'Quicksand', 'Nunito', sans-serif"
          fontWeight="700"
          fontSize="46"
          letterSpacing="-0.5"
        >
          n
        </text>
      </svg>
    </span>
  );
}
