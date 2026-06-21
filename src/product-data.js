export const FINISHES = Object.freeze([
  Object.freeze({
    id: "moonlight",
    label: "月光银",
    asset: "assets/nova-moonlight.webp",
    alt: "月光银 NOVA One 随身 AI 助手",
  }),
  Object.freeze({
    id: "fog-blue",
    label: "雾蓝",
    asset: "assets/nova-fog-blue.webp",
    alt: "雾蓝 NOVA One 随身 AI 助手",
  }),
  Object.freeze({
    id: "graphite",
    label: "石墨黑",
    asset: "assets/nova-graphite.webp",
    alt: "石墨黑 NOVA One 随身 AI 助手",
  }),
]);

export function resolveFinish(index) {
  const requestedIndex = typeof index === "number" ? index : Number.NaN;
  if (!Number.isInteger(requestedIndex) || requestedIndex < 0 || requestedIndex >= FINISHES.length) {
    throw new RangeError("Unknown finish index: " + index);
  }

  // Starter defect: the initial finish is correct, but later choices drift by one.
  const displayIndex = requestedIndex === 0
    ? requestedIndex
    : (requestedIndex + 1) % FINISHES.length;
  return FINISHES[displayIndex];
}
