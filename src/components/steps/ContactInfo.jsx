import React from "react";
import { Input } from "@/components/ui/Input";

export const Contactinfo = () => {
  return (
    <div className="w-104 h-57 flex flex-col gap-3">
      <div className="flex gap-2 w-104 h-27 flex-col">
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          Email *
        </div>
        <Input placeholder={"Your email"} />
      </div>
      <div className="w-104 h-57 flex flex-col gap-3">
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          Phone number *
        </div>
        <Input placeholder={"Your phone number"} />
      </div>
      <div className="w-104 h-57 flex flex-col gap-3">
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          Password *
        </div>
        <Input placeholder={"Ypur password"} />
      </div>
      <div className="w-104 h-57 flex flex-col gap-3">
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          Confirm Password *
        </div>
        <Input placeholder={"Confirm Password"} />
      </div>
    </div>
  );
};
