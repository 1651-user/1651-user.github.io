interface Props {
  isActive: boolean;
}

interface ButterflyConfig {
  fly: string;
  duration: number;
  delay: number;
  size: number;
  color: string;
  colorLight: string;
  flap: number;
}

const BUTTERFLIES: ButterflyConfig[] = [
  { fly: "fly1", duration: 24, delay: 0, size: 44, color: "#ffd23f", colorLight: "#ffe89a", flap: 0.42 },
  { fly: "fly2", duration: 30, delay: -7, size: 36, color: "#ff6b4a", colorLight: "#ffb4a0", flap: 0.38 },
  { fly: "fly3", duration: 27, delay: -13, size: 48, color: "#2f7fd8", colorLight: "#9fd3ff", flap: 0.45 },
  { fly: "fly4", duration: 34, delay: -4, size: 32, color: "#9fd3ff", colorLight: "#d6ecff", flap: 0.36 },
  { fly: "fly5", duration: 22, delay: -10, size: 40, color: "#b7a2ff", colorLight: "#d9ccff", flap: 0.4 },
  { fly: "fly6", duration: 29, delay: -16, size: 34, color: "#7ec98b", colorLight: "#bdebc0", flap: 0.44 },
];

const WingPaths = ({ color, colorLight }: { color: string; colorLight: string }) => (
  <>
    <path
      d="M47 47 C 42 20 24 6 12 16 C 1 26 20 44 47 47 Z"
      fill={color}
      opacity="0.95"
    />
    <path
      d="M47 47 C 43 32 30 18 20 21 C 12 24 22 41 47 47 Z"
      fill={colorLight}
    />
    <path
      d="M47 53 C 43 66 26 84 15 75 C 5 66 26 55 47 53 Z"
      fill={color}
      opacity="0.95"
    />
    <path
      d="M47 53 C 44 62 32 74 24 71 C 17 68 28 57 47 53 Z"
      fill={colorLight}
    />
  </>
);

export const Butterflies = ({ isActive }: Props) => {
  if (!isActive) return null;

  return (
    <div className="butterfly-field" aria-hidden="true">
      {BUTTERFLIES.map((b) => (
        <div
          key={b.fly}
          className="butterfly"
          style={{
            animation: `${b.fly} ${b.duration}s ease-in-out ${b.delay}s infinite`,
          }}
        >
          <div
            className="butterfly-bob"
            style={{ width: b.size * 2, height: b.size * 1.4 }}
          >
            <div className="wing wing-l" style={{ width: b.size, animationDuration: `${b.flap}s` }}>
              <svg
                viewBox="0 0 50 100"
                width={b.size}
                height={b.size * 1.4}
                preserveAspectRatio="xMidYMid meet"
              >
                <WingPaths color={b.color} colorLight={b.colorLight} />
              </svg>
            </div>
            <div className="wing wing-r" style={{ width: b.size, animationDuration: `${b.flap}s` }}>
              <svg
                viewBox="0 0 50 100"
                width={b.size}
                height={b.size * 1.4}
                preserveAspectRatio="xMidYMid meet"
              >
                <g transform="translate(50,0) scale(-1,1)">
                  <WingPaths color={b.color} colorLight={b.colorLight} />
                </g>
              </svg>
            </div>
            <span className="butterfly-body" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Butterflies;
