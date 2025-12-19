import { Input } from "@/components/ui/Input";

export const ProfileImage = () => {
  return (
    <div className="w-104 h-57 flex flex-col gap-3">
      <div className="flex gap-2 w-104 h-27 flex-col">
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          Date of birth *
        </div>
        <Input placeholder={"blabla"} />
      </div>

      <div>
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          Profile image *
        </div>
        <div className="bg-[#7F7F800D] w-106 h-45"></div>
      </div>
    </div>
  );
};
