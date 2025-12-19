import React from "react";

export const Header = () => {
  return (
    <div className="w-[416px] h-[129px] flex flex-col gap-[8px]">
      <img className="w-[60px] h-[60px]" src="logo.png" alt="" />
      <div className="text-[26px] font-semibold w-104 h-7.75 text-[#202124] text-shadow-[0_4px_4px_#00000040]">
        Join Us! 😎
      </div>
      <div className="text-[#8E8E8E] w-104 h- 5.5 text-[18px]  font-normal ">
        Please provide all current information accurately.
      </div>
    </div>
  );
};
