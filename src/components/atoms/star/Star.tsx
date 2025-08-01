"use client";
import { useEffect, useState } from "react";
import "./Star.scss";

interface StarsPosition {
  left: number;
  top: number;
}

export const Star = ({ left, top }: StarsPosition) => {
  const [shouldBlink, setShouldBlink] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const blink = Math.random() > 0.7;
      setShouldBlink(blink);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const style = {
    left: `${left}%`,
    top: `${top}%`,
  };

  return (
    <div className={`star ${shouldBlink ? "--animacion" : ""}`} style={style}>
      <div className="star__vertical"></div>
      <div className="star__center"></div>
      <div className="star__horizontal"></div>
    </div>
  );
};
