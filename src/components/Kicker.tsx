interface Props {
  label: string;
  color?: string;
  className?: string;
}

export const Kicker = ({ label, color, className = "" }: Props) => (
  <p
    className={`kicker ${className}`}
    style={color ? ({ "--c": color } as React.CSSProperties) : undefined}
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.1l-5.9 3.4 1.6-6.6L2.5 8.4l6.8-.6z" />
    </svg>
    {label}
  </p>
);

export default Kicker;
