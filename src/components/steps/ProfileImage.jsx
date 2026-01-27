import React from "react";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Input } from "../ui/Input";
import { Header } from "@/components/layer/Header";
import { validateStepThree } from "@/utils/validators";
import { saveFormValues, retrieveFormValues } from "@/utils/localStorage";

export const ProfileImage = ({
  handleChange,
  formValues,
  formErrors,
  setFormErrors,
  handleClick,
  clearImage,
}) => {
  const inputRef = useRef(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    saveFormValues(formValues, step);

    setIsSubmitted(true);

    const { errors, isValid } = validateStepThree(formValues);
    setFormErrors(errors);

    if (isValid) {
      handleClick();
    }
  };

  const handleClicks = () => {
    inputRef.current?.click();
  };

  const handleFiles = (files) => {
    const file = files[0];
    if (!file || !file.type.startsWith("image/")) {
      return;
    }

    const update = URL.createObjectURL(file);
    setImageUrl(update);

    handleChange({
      target: {
        name: "profile",
        value: file,
      },
    });
  };

  const handleChanges = (event) => {
    handleFiles(event.target.files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const hanfleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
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
      <div className="w-[416px] flex flex-col gap-7 ">
        <Header />
        <div className="w-[416px] flex flex-col gap-6">
          <div className="w-[416px] flex flex-col">
            <Input
              type="date"
              min="1970-01-01"
              max="Date.now"
              name="birthday"
              onChange={handleChange}
              LabelName="Date of birth"
              value={formValues.birthday}
              error={formErrors.birthday}
            />
            <p className="text-red-500 text-xs ">{formErrors.birthday}</p>
          </div>
          <div className="w-[416px] flex flex-col">
            <Input
              type="file"
              LabelName="Profile image"
              name="profile"
              hidden
            />

            <div
              onClick={handleClicks}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={hanfleDrop}
              className={`flex flex-col text-center justify-center items-center w-104 h-45 bg-gray-200 rounded-md  cursor-pointer relative overflow-hidden
             ${
               isDragging
                 ? "border-2 border-dashed border-black-500 bf-[#7F7F800D]"
                 : "bg-[#7F7F800D]"
             }
          `}
            >
              {!imageUrl && (
                <div className="flex flex-col items-center justify-center absolute inset-0">
                  <img
                    className="bg-white rounded-full w-4 h-4 object-cover"
                    src="image.png"
                    alt=""
                  />
                  <p className="pt-2 text-[14px]">Browse or Drop Image</p>
                </div>
              )}
              <input
                type="file"
                hidden
                ref={inputRef}
                accept="image/*"
                onChange={handleChanges}
              />
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="image"
                  className="w-full h-full object-cover object-center"
                />
              )}
              <button
                type="button"
                onClick={clearImage}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>
            {formErrors.profile && (
              <p className="text-red-500 text-xs mt-7">{formErrors.profile}</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
