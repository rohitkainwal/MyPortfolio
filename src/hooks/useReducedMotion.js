import useMedia from "./useMedia";
import { REDUCED_MOTION } from "../lib/motion";

// Lets the JS-driven animation opt out the same way the CSS in index.css does.
export default function useReducedMotion() {
  return useMedia(REDUCED_MOTION);
}
