import React from "react";
import { Input } from "@/components/ui/Input";

export const Privateinfo = ({
  handleChange,
  formValues,
  formErrors,
  // setFormErrors,
  // handleClick,
}) => {
  // const handleSubmit = () => {
  //   const { errors, isValid } = validateStepOne(formValues);
  //   setFormErrors(errors);

  //   if (isValid) {
  //     handleClick();
  //   }
  // };
  // console.log(formErrors);
  return (
    <div className="w-104 h-57 flex flex-col gap-3">
      <div className="flex gap-2 w-104 h-27 flex-col">
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          First name *
        </div>
        <Input
          name="firstname"
          value={formValues.firstname}
          onChange={handleChange}
          placeholder={"Your first name"}
        />
        {formErrors?.firstname && (
          <p className="text-red-500 text-xs">{formErrors.firstname}</p>
        )}
      </div>
      <div className="w-104 h-57 flex flex-col gap-3">
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          Last name *
        </div>
        <Input
          name="lastname"
          value={formValues.lastname}
          onChange={handleChange}
          placeholder={"Your last name"}
        />
        {formErrors?.lastname && (
          <p className="text-red-500 text-xs">{formErrors.lastname}</p>
        )}
      </div>
      <div className="w-104 h-57 flex flex-col gap-3">
        <div className="w-104 h-4 text-[14px] font-semibold text-black">
          Username *
        </div>
        <Input
          name="username"
          value={formValues.username}
          onChange={handleChange}
          placeholder={"Your username"}
        />
        {formErrors?.username && (
          <p className="text-red-500 text-xs">{formErrors.username}</p>
        )}
      </div>
      {/* Continue Button */}
      {/* <button
        type="button"
        onClick={handleSubmit}
        className="w-full h-11 bg-black text-white rounded-md mt-4"
      >
        Submit
      </button> */}
    </div>
  );
};
