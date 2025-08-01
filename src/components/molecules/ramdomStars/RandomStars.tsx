"use client"
import { useEffect, useState } from "react";
import { Star } from "@/components/atoms/star";
import ShootingStar from "@/components/atoms/ShootingStar/ShootingStar";
import './RandomStars.scss';

// Definimos el tipo de cada estrella
interface StarData {
  id: number;
  position: {
    left: number;
    top: number;
  };
}

export const RandomStars = () => {
  const [stars, setStars] = useState<StarData[]>([]);
  const numStars = 50;

  useEffect(() => {
    const randomPosition = (): { left: number; top: number } => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
    });

    const generatedStars: StarData[] = Array.from({ length: numStars }, (_, index) => ({
      id: index,
      position: randomPosition(),
    }));

    setStars(generatedStars);
  }, []);

  return (
    <div className="random-stars">
      {stars.map((star) => (
        <Star key={star.id} left={star.position.left} top={star.position.top} />
      ))}
      <ShootingStar />
    </div>
  );
};
