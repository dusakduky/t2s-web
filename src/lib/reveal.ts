const SKIP = ".hero-marquee, .flip-inner, form, [data-no-reveal]";

function collect(root: HTMLElement) {
  const targets: HTMLElement[] = [];

  for (const child of Array.from(root.children) as HTMLElement[]) {
    if (child.matches(SKIP) || child.closest(SKIP)) continue;
    const grid = child.querySelector<HTMLElement>("[class*='grid-cols']");
    if (grid && grid.children.length > 1) {
      const wrap = grid.parentElement;
      if (wrap) {
        for (const bit of Array.from(wrap.children) as HTMLElement[]) {
          if (bit === grid) targets.push(...(Array.from(grid.children) as HTMLElement[]));
          else if (!bit.matches(SKIP)) targets.push(bit);
        }
      } else {
        targets.push(child);
      }
      continue;
    }
    targets.push(child);
  }

  const seen = new Set<HTMLElement>();
  return targets.filter((el) => {
    if (seen.has(el) || el.matches(SKIP) || el.closest(".hero-marquee")) return false;
    seen.add(el);
    return true;
  });
}

export function bindReveal(root: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const list = collect(root);
  list.forEach((el) => {
    el.classList.remove("is-in", "is-shown");
    el.classList.add("reveal");
  });

  let inViewIndex = 0;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        if (!el.style.getPropertyValue("--reveal-delay")) {
          el.style.setProperty("--reveal-delay", `${Math.min(inViewIndex, 7) * 75}ms`);
          inViewIndex += 1;
        }
        el.classList.add("is-in");
        io.unobserve(el);
      }
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
  );

  list.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 40) {
      el.style.setProperty("--reveal-delay", `${Math.min(inViewIndex, 7) * 75}ms`);
      inViewIndex += 1;
      el.classList.add("is-in");
      return;
    }
    io.observe(el);
  });

  const onEnd = (event: AnimationEvent) => {
    if (event.animationName !== "fade-up") return;
    const el = event.currentTarget as HTMLElement;
    el.classList.remove("reveal");
    el.classList.add("is-shown");
    el.style.removeProperty("--reveal-delay");
  };

  list.forEach((el) => el.addEventListener("animationend", onEnd));

  return () => {
    io.disconnect();
    list.forEach((el) => {
      el.removeEventListener("animationend", onEnd);
      el.classList.remove("reveal", "is-in", "is-shown");
      el.style.removeProperty("--reveal-delay");
    });
  };
}
