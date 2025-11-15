import React from "react";

export default function Button({
  children,
  bgColor = "bg-orange-500",
  hoverColor = "hover:bg-orange-600",
  textColor = "text-white",
  padding = "px-3 py-1",
  rounded = "rounded-full",
  margin = "",
  fontSize = "text-base",
  fontWeight = "font-semibold",
  shadow = "shadow-md",
  border = "",
  width = "",
  height = "",
  className = "",
  onClick = () => {},
}) {
  const classes = `
    ${bgColor} 
    ${hoverColor} 
    ${textColor} 
    ${padding} 
    ${rounded} 
    ${margin} 
    ${fontSize} 
    ${fontWeight} 
    ${shadow} 
    ${border} 
    ${width} 
    ${height} 
    transition-all duration-300 ease-in-out
    ${className}
  `;

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
