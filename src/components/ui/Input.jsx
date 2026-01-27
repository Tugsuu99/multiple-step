import React from "react";
import { Label } from "./Label";

export const Input = ({
  name,
  placeholder,
  LabelName,
  type = "text",
  hidden = false,
  error,
  onChange,
  value,
}) => {
  return (
    <div className="flex flex-col pb-2 text-[14px]">
      <Label val={LabelName} />
      <input
        name={name}
        hidden={hidden}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className={`w-[416px] h-[44px] rounded-lg border p-3 ${
          error ? "border-red-500" : "border-[#cbd5e1]"
        }`}
      />
    </div>
  );
};
