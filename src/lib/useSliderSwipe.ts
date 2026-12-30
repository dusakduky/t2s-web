import { useRef, type TouchEventHandler } from "react";

const SWIPE_PX = 48;
const LOCK_PX = 10;
const MOBILE = "(max-width: 767px)";

export function useSliderSwipe(goPrev: () => void, goNext: () => void) {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const axis = useRef<"x" | "y" | null>(null);

  const reset = () => {
    touchStartX.current = null;
    touchStartY.current = null;
    axis.current = null;
  };

  const onTouchStart: TouchEventHandler = (event) => {
    if (!window.matchMedia(MOBILE).matches) return;
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchStartY.current = event.touches[0]?.clientY ?? null;
    axis.current = null;
  };

  const onTouchMove: TouchEventHandler = (event) => {
    if (!window.matchMedia(MOBILE).matches) return;
    const startX = touchStartX.current;
    const startY = touchStartY.current;
    if (startX == null || startY == null || axis.current != null) return;
    const x = event.touches[0]?.clientX ?? startX;
    const y = event.touches[0]?.clientY ?? startY;
    const dx = Math.abs(x - startX);
    const dy = Math.abs(y - startY);
    if (dx >= LOCK_PX || dy >= LOCK_PX) axis.current = dx > dy ? "x" : "y";
  };

  const onTouchEnd: TouchEventHandler = (event) => {
    if (!window.matchMedia(MOBILE).matches) {
      reset();
      return;
    }
    const startX = touchStartX.current;
    const startY = touchStartY.current;
    const locked = axis.current;
    reset();
    if (startX == null || startY == null || locked === "y") return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX == null) return;
    const delta = endX - startX;
    if (Math.abs(delta) < SWIPE_PX) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const onTouchCancel: TouchEventHandler = () => reset();

  return {
    swipeProps: {
      className: "touch-pan-y",
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel,
    } as const,
  };
}