import React from "react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Input } from "../ui/Input";
import { Header } from "@/components/layer/Header";
import { validateStepTwo } from "@/utils/validators";
import { saveFormValues, retrieveFormValues } from "@/utils/localStorage";

export const ContactInfo = ({
  handleChange,
  formValues,
  formErrors,
  setFormErrors,
  handleClick,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    saveFormValues(formValues, step);

    setIsSubmitted(true);

    const { errors, isValid } = validateStepTwo(formValues);
    setFormErrors(errors);

    if (isValid) {
      handleClick();
    }
  };

  useEffect(() => {
    const valueFromLocalStorage = retrieveFormValues();
    console.log(valueFromLocalStorage);
  }, []);

  return (
    <motion.div
      initial="enter"
      animate="active"
      exit="exit"
      transition={{ duration: 0.5 }}
    >
      <div className="w-[416px]  flex flex-col gap-7 ">
        <Header />
        <div className="w-[416px] flex flex-col gap-6">
          <div className="w-[416px] h-[68px]  flex flex-col ">
            <Input
              type="text"
              onChange={handleChange}
              LabelName="Email"
              name="email"
              value={formValues.email}
              placeholder="Your email"
              error={formErrors.email}
            />
            <p className="text-red-500 text-xs ">{formErrors.email}</p>
          </div>
          <div className="w-[416px] h-[68px] flex flex-col ">
            <Input
              type="text"
              onChange={handleChange}
              LabelName="Phone number"
              name="phoneNumber"
              value={formValues.phoneNumber}
              placeholder="Your phone number"
              error={formErrors.phoneNumber}
            />
            <p className="text-red-500 text-xs ">{formErrors.phoneNumber}</p>
          </div>
          <div className="w-[416px] h-[68px] flex flex-col ">
            <Input
              type="password"
              onChange={handleChange}
              LabelName="Password"
              name="password"
              value={formValues.password}
              placeholder="Your password"
              error={formErrors.password}
            />
            <p className="text-red-500 text-xs ">{formErrors.password}</p>
          </div>
          <div className="w-[416px] h-[68px] flex flex-col ">
            <Input
              type="password"
              onChange={handleChange}
              LabelName="Confirm password"
              name="confirmPassword"
              value={formValues.confirmPassword}
              placeholder="Confirm password"
              error={formErrors.confirmPassword}
            />
            <p className="text-red-500 text-xs ">
              {formErrors.confirmPassword}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
