import { useEffect } from "react";
import { SITE_URL } from "../data/seo";

// Gives a page its own title, description and canonical address while it is
// mounted, and puts the home page's back when it goes. Google renders the
// page's script, so a case study indexes under its own title and URL rather
// than as a copy of the home page. Link-preview scrapers do not run script;
// they get the home page's card, which is fine for a portfolio.
//
// `noindex` keeps a page out of search: used for the "project not found"
// page, which the SPA serves at any unknown /work/ address.
const set = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (!el) return null;
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return () => el.setAttribute(attr, previous);
};

export default function useSeo({ title, description, path, noindex = false }) {
  useEffect(() => {
    const previousTitle = document.title;
    if (title) document.title = title;

    const undo = [
      description && set('meta[name="description"]', "content", description),
      description && set('meta[property="og:description"]', "content", description),
      title && set('meta[property="og:title"]', "content", title),
      path && set('link[rel="canonical"]', "href", SITE_URL + path),
      path && set('meta[property="og:url"]', "content", SITE_URL + path),
      noindex && set('meta[name="robots"]', "content", "noindex"),
    ].filter(Boolean);

    return () => {
      document.title = previousTitle;
      undo.forEach((restore) => restore());
    };
  }, [title, description, path, noindex]);
}
