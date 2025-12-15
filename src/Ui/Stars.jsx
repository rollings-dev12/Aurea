import React from "react";
import { StarIcon as SolidStarIcon } from "@heroicons/react/24/solid";
import { StarIcon as OutlineStarIcon } from "@heroicons/react/24/outline";

const StarRating = ({ rating, max = 5 }) => {
  const stars = [];

  for (let i = 1; i <= max; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(
        <SolidStarIcon
          key={i}
          className="w-5 h-5 text-yellow-400 inline-block"
        />
      );
    } else {
      stars.push(
        <OutlineStarIcon
          key={i}
          className="w-5 h-5 text-yellow-400 inline-block"
        />
      );
    }
  }

  return <div className="flex items-center">{stars}</div>;
};

export default StarRating;
