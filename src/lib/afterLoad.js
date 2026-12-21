// Resolves once the page has finished loading and the browser is idle.
//
// Everything that is nice to have but not needed for the first paint waits
// on this: the animation engine, Lenis, the case study chunk, the background
// canvas. A plain requestIdleCallback isn't enough on its own, because the
// browser is often "idle" while it is still waiting on the network, so work
// queued that way lands in front of the first paint on a slow phone.
let ready = null;

export default function afterLoad() {
  ready ??= new Promise((resolve) => {
    const idle = () =>
      (window.requestIdleCallback ?? ((fn) => setTimeout(fn, 200)))(
        () => resolve(),
        { timeout: 1500 }
      );
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  });
  return ready;
}
