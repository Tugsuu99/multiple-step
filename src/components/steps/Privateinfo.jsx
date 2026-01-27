import React from "react";
import { motion } from "framer-motion";
import { Input } from "../ui/Input";
import { Header } from "../layer/Header";

export const Privateinfo = ({
  handleChange,
  formValues,
  formErrors,
  handleClick,
  setFormErrors,
}) => {
  return (
    <motion.div
      initial="enter"
      animate="active"
      exit="exit"
      transition={{ duration: 0.5 }}
    >
      <div className="w-[416px] h-[385px] flex flex-col gap-7 ">
        <Header />
        <div className="w-[416px] h-[228px] flex flex-col gap-6 ">
          <div className="w-[416px] h-[68px] flex flex-col ">
            <Input
              type="text"
              onChange={handleChange}
              LabelName="First name"
              name="firstName"
              value={formValues.firstName}
              placeholder=" Your first name"
              error={formErrors.firstName}
            />
            <p className="text-red-500 text-xs text-black">
              {formErrors.firstName}
            </p>
          </div>
          <div className="w-[416px] h-[68px] flex flex-col">
            <Input
              type="text"
              onChange={handleChange}
              LabelName="Last name"
              name="lastName"
              value={formValues.lastName}
              placeholder=" Your last name"
              error={formErrors.lastName}
            />
            <p className="text-red-500 text-xs   ">{formErrors.lastName}</p>
          </div>
          <div className="w-[416px] h-[68px] flex flex-col">
            <Input
              type="text"
              onChange={handleChange}
              LabelName="Username"
              name="username"
              value={formValues.username}
              placeholder=" Your username"
              error={formErrors.username}
            />
            <p className="text-red-500 text-xs ">{formErrors.username}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
