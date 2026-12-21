import { useCallback, useEffect, useState } from "react";
import { PageLocationContext, RouterContext, useNavigate } from "./location";

// The site has two kinds of page, / and /work/<slug>, and needs four things
// from a router: a link, the current location, a URL parameter and the back
// button. This is those four on the History API. It replaced React Router,
// which did the same job at 11 kB (gzipped) of the first download, a cost a
// phone pays before anything is painted.

let keySeed = 0;
const newKey = () => `${Date.now().toString(36)}-${(keySeed++).toString(36)}`;

// `key` is "default" for the entry a visit started on, and unique for every
// entry this router has pushed. `state` is whatever the link passed along.
const read = () => ({
  pathname: window.location.pathname,
  hash: window.location.hash,
  state: window.history.state?.usr ?? null,
  key: window.history.state?.key ?? "default",
});

export function Router({ children }) {
  const [location, setLocation] = useState(read);

  useEffect(() => {
    // Route changes place the scroll themselves (lib/pageTransition.js).
    window.history.scrollRestoration = "manual";
    const onPop = () => setLocation(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to, { state = null, replace = false } = {}) => {
    const entry = { usr: state, key: newKey() };
    if (replace) window.history.replaceState(entry, "", to);
    else window.history.pushState(entry, "", to);
    setLocation(read());
  }, []);

  return (
    <RouterContext.Provider value={{ location, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

// Pins a location for everything inside it, for a page that is fading out.
export function PageLocation({ location, children }) {
  return (
    <PageLocationContext.Provider value={location}>
      {children}
    </PageLocationContext.Provider>
  );
}

// An ordinary <a href>, so it can be opened in a new tab, copied or
// middle-clicked as usual. A plain left click stays in the page instead.
export function Link({ to, state, onClick, target, ...props }) {
  const navigate = useNavigate();

  const handleClick = (e) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      (target && target !== "_self")
    )
      return;
    e.preventDefault();
    if (to !== window.location.pathname) navigate(to, { state });
  };

  return <a href={to} target={target} onClick={handleClick} {...props} />;
}
