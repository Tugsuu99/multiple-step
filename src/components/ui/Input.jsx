import React from "react";

export const Input = ({ placeholder }) => {
  return (
    <input
      className="w-104 h-11 p-3 rounded-lg border-[1px] text-[#8B8E95]"
      type="text"
      placeholder={placeholder}
    />
  );
};
