import { FC, useEffect, useMemo, useState } from "react";

interface LiveClockProps {
  timeZone: string;
}

const LiveClock: FC<LiveClockProps> = ({ timeZone }) => {
  const [time, setTime] = useState<string>("");

  const formatter = useMemo(
    () =>
      new Intl.DateTimeFormat("de-CH", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone,
        hour12: false,
      }),
    [timeZone]
  );

  useEffect(() => {
    const updateClock = () => setTime(formatter.format(new Date()));
    updateClock();
    const intervalId = setInterval(updateClock, 1000);
    return () => clearInterval(intervalId);
  }, [formatter]);

  const city = timeZone.split("/")[1];

  return (
    <div
      className="text-3xl text-secondary-foreground font-semibold"
      aria-live="polite"
      aria-label="Current time"
    >
      {time ? (
        <div className="flex items-center justify-center gap-[0.5vw]">
          <span>{city}</span>,<span>{time}</span>
        </div>
      ) : (
        <div aria-hidden="true">&nbsp;</div>
      )}
    </div>
  );
};

export default LiveClock;
