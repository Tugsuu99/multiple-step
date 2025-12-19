import React from "react";

export const Success = () => {
  return (
    <div className="w-120 h-[193px] flex flex-col gap-7 bg-white p-8 ">
      <img className="w-15 h-15" src="logo.png" alt="" />
      <div className="text-[26px] font-semibold w-104 h-7.75 text-[#202124]">
        You're All Set 🔥
      </div>
      <div className="text-[#8E8E8E] w-104 h- 5.5 text-[18px]  font-normal">
        We have received your submission. Thank you!
      </div>
    </div>
  );
};
