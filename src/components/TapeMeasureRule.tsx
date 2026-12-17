// A recurring structural motif tied directly to the subject matter — "made
// to your exact measurements" — rather than a generic divider or card
// shadow. Renders as a strip of tailor's-tape tick marks: a tall tick every
// 10 units, a medium tick every 5, short ticks between. Pure CSS, no image.
export function TapeMeasureRule({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-4 w-full ${className}`}
      style={{
        backgroundImage: `repeating-linear-gradient(
          to right,
          currentColor 0 1.5px,
          transparent 1.5px 10px
        ),
        repeating-linear-gradient(
          to right,
          currentColor 0 1.5px,
          transparent 1.5px 50px
        )`,
        backgroundSize: "10px 45%, 50px 100%",
        backgroundPosition: "left bottom, left bottom",
        backgroundRepeat: "repeat-x, repeat-x",
      }}
    />
  );
}
