// import { isEmpty } from "./validation-utils";

// export const validateStepOne = (formValues) => {
//   const errors = {};

//   if (isEmpty(formValues.lastname)) {
//     errors.lastname = "Овгоо оруулна уу";
//   }

//   if (isEmpty(formValues.firstname)) {
//     errors.lastname = "Нэрээ оруулна уу";
//   }

//   if (isEmpty(formValues.username)) {
//     errors.lastname = "Хэрэглэгчийн нэр оруулна уу";
//   }

//   const isValid = Object.keys(errors).length === 0;

//   return { errors, isValid };
// };

// export const validateStepTwo = (formValues) => {};

// export const validateStepThree = (formValues) => {};

import { isEmpty } from "./validation-utils";

export const validateStepOne = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.lastname)) {
    errors.lastname = "Овгоо оруулна уу";
  }

  if (isEmpty(formValues.firstname)) {
    errors.firstname = "Нэрээ оруулна уу";
  }

  if (isEmpty(formValues.username)) {
    errors.username = "Хэрэглэгчийн нэр оруулна уу";
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};

export const validateStepTwo = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.email)) {
    errors.email = "Имэйл хаяг оруулна уу";
  }

  if (isEmpty(formValues.phone)) {
    errors.phone = "Утасны дугаар оруулна уу";
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};

export const validateStepThree = (formValues) => {
  const errors = {};

  if (!formValues.avatar) {
    errors.avatar = "Зураг сонгоно уу";
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};
