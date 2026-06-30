interface WaveDividerProps {
  fromColor?: string;
  toColor?: string;
  flip?: boolean;
}

const WaveDivider = ({ fromColor = "#024359", toColor = "#f8573a", flip = false }: WaveDividerProps) => (
  <div className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`} style={{ marginTop: -1, marginBottom: -1 }}>
    <svg
      viewBox="0 0 1440 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto block"
      preserveAspectRatio="none"
    >
      <path
        d="M0,40 C360,100 720,0 1080,60 C1260,80 1380,30 1440,40 L1440,100 L0,100 Z"
        fill={toColor}
      />
      <path
        d="M0,0 L0,40 C360,100 720,0 1080,60 C1260,80 1380,30 1440,40 L1440,0 Z"
        fill={fromColor}
      />
    </svg>
  </div>
);

export default WaveDivider;
