import QuoteText from "./QuoteText.jsx";
import React, { useEffect, useRef, useState } from "react";
import "./QuoteHardDays.css";

export default function QuoteHardDays() {
  const quote = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry.intersectionRatio >= 0.6) setVisible(true);
      else if (entry.intersectionRatio === 0) setVisible(false);
    }, { threshold: [0, 0.6], rootMargin: "0px 0px -28% 0px" });
    observer.observe(quote.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className={"salon-s56"}>
        <figure ref={quote} className="salon-s55 quote-reveal" data-visible={visible}>
          <span className={"salon-s24"} ></span>
          <span className={"salon-s25"} ></span>
          <QuoteText text={"Don’t let the hard days win."} className="salon-s53" />
          <figcaption className={"salon-s54"} >
            {"Sarah J. Maas · "}
            <span className={"salon-s28"}>{"A Court of Mist and Fury"}</span>
          </figcaption>
        </figure>
      </div>
    </>
  );
}
