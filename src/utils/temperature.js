
export const convertTemp = (celsius, unit) => {
  if (unit === "F") {
    return (celsius * 9) / 5 + 32;
  }

  return celsius;
};

export const formatTemp = (celsius, unit) => {
  return `${Math.round(convertTemp(celsius, unit))}°${unit}`;
};
