import { useEffect, useState } from "react";

// Formatted in the given zone rather than the viewer's: the point of the clock
// in the hero is what hour it is where the work gets done, not where the person
// reading it happens to be sitting.
const read = (timeZone) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());

export default function useLocalTime(timeZone) {
  const [time, setTime] = useState(() => read(timeZone));

  useEffect(() => {
    let interval = 0;

    // Wait out the rest of the current minute first, then tick on the minute.
    // A flat 60s interval started at load drifts off the real minute boundary
    // by however long the page took to get here, so the clock would change at
    // some arbitrary second and read as stale on either side of it.
    const timeout = setTimeout(
      () => {
        setTime(read(timeZone));
        interval = setInterval(() => setTime(read(timeZone)), 60_000);
      },
      (60 - new Date().getSeconds()) * 1000
    );

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [timeZone]);

  return time;
}
