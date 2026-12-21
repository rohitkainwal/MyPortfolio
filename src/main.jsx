import React from "react";
import ReactDOM from "react-dom/client";
import { LazyMotion, MotionConfig } from "motion/react";
import App from "./App";
import afterLoad from "./lib/afterLoad";
import { Router } from "./lib/router";
import "./index.css";

// The animation engine arrives in its own chunk, and not until the page has
// loaded and gone idle: nothing above the fold on the home page needs it, and
// fetching it earlier puts it in the way of the first paint on a slow phone.
// Until it lands, motion components render their starting styles. If it never
// lands, data-motion="off" tells index.css to show everything anyway, so a
// failed download can't leave anything hidden.
const loadFeatures = () =>
  afterLoad()
    .then(() => import("./lib/motionFeatures"))
    .then((m) => m.default)
    .catch((err) => {
      document.documentElement.dataset.motion = "off";
      throw err;
    });

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      {/* reducedMotion="user": with the OS setting on, movement is dropped and
          opacity fades are kept, which is what the brief asks for. */}
      <MotionConfig reducedMotion="user">
        <LazyMotion features={loadFeatures} strict>
          <App />
        </LazyMotion>
      </MotionConfig>
    </Router>
  </React.StrictMode>
);
