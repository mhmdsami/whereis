"use client";

import { useEffect, useState } from "react";
import { untilLabel } from "@/lib/format";

export function Countdown({ date, initial }: { date: string; initial: string }) {
  const [text, setText] = useState(initial);

  useEffect(() => {
    const update = () => setText(untilLabel(date));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [date]);

  return <>{text}</>;
}
