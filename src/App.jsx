import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Toaster } from "react-hot-toast";
import useSmoothScroll from "./hooks/useSmoothScroll";
import useMedia from "./hooks/useMedia";
import useTilt from "./hooks/useTilt";
import Backdrop from "./components/Backdrop";
import Home from "./pages/Home";
import { FINE_POINTER, REDUCED_MOTION, pageFade } from "./lib/motion";
import { enterPage, settlePage } from "./lib/pageTransition";
import { CaseStudy } from "./pages/routes";
import { PageLocation } from "./lib/router";
import { matchPath, useLocation } from "./lib/location";

// Only on a desktop with a mouse and motion allowed.
const Cursor = lazy(() => import("./components/Cursor"));

export default function App() {
  useSmoothScroll();
  useTilt();

  const location = useLocation();
  const fine = useMedia(FINE_POINTER);
  const reduced = useMedia(REDUCED_MOTION);

  // Only pages that arrive by navigation get the entrance treatment; the page
  // a visitor lands on renders in place. Once they have moved, every page
  // after that arrives by navigation, including a return to the first one.
  const [landing] = useState(location.pathname);
  const [navigated, setNavigated] = useState(false);
  if (!navigated && location.pathname !== landing) setNavigated(true);
  const entering = navigated || location.pathname !== landing;

  // Two kinds of page: a case study at /work/<slug>, and home for anything
  // else.
  const study = matchPath("/work/:slug", location.pathname);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Backdrop />

      <AnimatePresence initial={false} onExitComplete={settlePage}>
        <Page key={location.pathname} entering={entering}>
          {/* Pinned, so a page fading out keeps reading the location it was
              rendered for rather than the one replacing it. */}
          <PageLocation location={location}>
            {study ? (
              <Suspense fallback={null}>
                <CaseStudy slug={study.slug} />
              </Suspense>
            ) : (
              <Home />
            )}
          </PageLocation>
        </Page>
      </AnimatePresence>

      {fine && !reduced && (
        <Suspense fallback={null}>
          <Cursor />
        </Suspense>
      )}

      <Toaster
        position="top-center"
        containerStyle={{ top: "6rem" }}
        toastOptions={{
          style: {
            background: "var(--card)",
            color: "var(--ink)",
            border: "1px solid var(--line)",
            borderRadius: "999px",
            fontSize: "14px",
          },
        }}
      />
    </>
  );
}

// One route's worth of page. A page that arrives by navigation starts out
// pinned over the one leaving (see lib/pageTransition.js) so the project image
// can travel between them, then drops back into normal scrolling once the old
// page has faded out.
function Page({ entering, children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (entering) enterPage(ref.current);
    // Mount-only: a page enters once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <m.div
      ref={ref}
      className="page"
      variants={pageFade}
      initial={entering ? "initial" : false}
      animate="animate"
      exit="exit"
    >
      {children}
    </m.div>
  );
}
