export default function BlueprintLine({ className }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <svg width="100%" height="100%" className="opacity-30">
        <line x1="0" y1="0" x2="100%" y2="0" stroke="#C8A96A" strokeDasharray="10 10" />
        <line x1="0" y1="0" x2="0" y2="100%" stroke="#C8A96A" strokeDasharray="10 10" />
      </svg>
    </div>
  );
}
