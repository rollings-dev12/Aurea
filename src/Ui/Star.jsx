import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";

import {
  faUser,
  faHeart,
  faCartShopping,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

const icons = {
  user: faUser,
  heart: faHeart,
  cart: faCartShopping,
  star: faStar,
  empty: faStarRegular,
};

const containerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
};

const starContainer = {
  display: "flex",
  gap: "4px",
};

const Star = ({
  maxRating = 5,
  name,
  color = "black",
  fontSize = "24px",
  margin = "0",
  marginTop = "0",
  activeColor = "blue",
  className = "",
  style = {},
}) => {
  const [rating, setRating] = useState(0);
  const [tempRating, setTempRating] = useState(0);

  const icon = icons[name];
  const emptyIcon = icons.empty;

  const isStar = name === "star";

  const PointPerStar = 20;

  function handleRating(ratingValue) {
    setRating(ratingValue * PointPerStar);
  }

  return (
    <div style={{ ...containerStyle, ...style }} className={className}>
      <div style={starContainer}>
        {Array.from({ length: maxRating }, (_, i) => {
          const full = isStar
            ? (tempRating || rating / PointPerStar) >= 1 + i
            : true;
          const iconColor = isStar ? (full ? activeColor : color) : color;

          return (
            <span key={`${name}-${i}`}>
              <FontAwesomeIcon
                icon={isStar ? (full ? icon : emptyIcon) : icon}
                onClick={isStar ? () => handleRating(1 + i) : undefined}
                onMouseEnter={isStar ? () => setTempRating(1 + i) : undefined}
                onMouseLeave={isStar ? () => setTempRating(0) : undefined}
                style={{ color: iconColor, fontSize, margin, marginTop }}
                className={`${name}-icon`}
              />
            </span>
          );
        })}
      </div>
      {isStar && (
        <p className="star-rating-number">
          ({tempRating * PointPerStar || rating || 0}%)
        </p>
      )}
    </div>
  );
};

export default Star;
