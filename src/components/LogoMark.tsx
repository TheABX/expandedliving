function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 14L16 4L28 14V26H20V18H12V26H4V14Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M12 18H20" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default LogoMark;
