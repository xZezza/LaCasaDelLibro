import StarField from "./StarField.jsx";
import QuoteText from "./QuoteText.jsx";
import React, { useEffect, useRef, useState } from "react";
import "./QuoteStars.css";
import StoryGuests from "../Characters/StoryGuests.jsx";

export default function QuoteStars() {
  const quote = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (entry.isIntersecting) setVisible(true);
      else if (entry.intersectionRatio === 0) setVisible(false);
    }, { threshold: [0, 0.15], rootMargin: "0px" });
    observer.observe(quote.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id="star-quote" className={"salon-s166"}>
        <figure
          ref={quote}
          className="salon-s165 quote-with-guest quote-guest-stars quote-reveal" data-visible={visible}
        >
          <div className="quote-window-stage">
            <StoryGuests group="acotar" placement="stars" />
          </div>
          {"\n    "}
          <StarField />
          {"\n    "}
          <span
            aria-hidden={"true"}
            className={"salon-s162"}

          >
            {"✦ ✧ ✦"}
          </span>
          <QuoteText text={"To the stars who listen and the dreams that are answered."} breakBefore="and" className="salon-s163" />
          <figcaption className={"salon-s164"} >
            {"Sarah J. Maas · "}
            <span className={"salon-s28"}>{"A Court of Mist and Fury"}</span>
          </figcaption>
        </figure>
      </div>
    </>
  );
}
