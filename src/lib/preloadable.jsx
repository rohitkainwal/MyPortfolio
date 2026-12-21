import { lazy } from "react";

// React.lazy, plus a preload() that can be called ahead of time. Once the
// chunk is in, the component renders straight away instead of suspending for a
// tick, which matters for the case study: a page that suspends on arrival has
// nothing for the project image to fly to.
export default function preloadable(load) {
  let Loaded = null;
  let pending = null;

  const preload = () =>
    (pending ??= load().then((mod) => {
      Loaded = mod.default;
      return mod;
    }));

  const Lazy = lazy(preload);

  function Preloadable(props) {
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
  }
  Preloadable.preload = preload;
  return Preloadable;
}
