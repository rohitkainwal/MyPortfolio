import { createContext, useContext } from "react";

// Location state shared by lib/router.jsx and the pages. Kept apart from the
// components in router.jsx so fast refresh can reload those on their own.

export const RouterContext = createContext(null);
// The location a page was rendered for. A page that is fading out reads its
// own location here rather than the one that replaced it.
export const PageLocationContext = createContext(null);

export function useLocation() {
  const page = useContext(PageLocationContext);
  const router = useContext(RouterContext);
  return page ?? router.location;
}

export function useNavigate() {
  return useContext(RouterContext).navigate;
}

// "/work/:slug" against "/work/nomadgo" -> { slug: "nomadgo" }, or null.
export function matchPath(pattern, pathname) {
  const want = pattern.split("/").filter(Boolean);
  const have = pathname.split("/").filter(Boolean);
  if (want.length !== have.length) return null;

  const params = {};
  for (let i = 0; i < want.length; i++) {
    if (want[i].startsWith(":")) params[want[i].slice(1)] = decodeURIComponent(have[i]);
    else if (want[i] !== have[i]) return null;
  }
  return params;
}
