import { isEmail, isEmpty, isPhoneNumber } from "./validation";

export const validateStepOne = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.lastName)) {
    errors.lastName = "Овгоо оруулна уу";
  }

  if (isEmpty(formValues.firstName)) {
    errors.firstName = " Нэрээ оруулна уу";
  }

  if (isEmpty(formValues.username)) {
    errors.username = "Хэрэглэгчийн нэрээ оруулна уу";
  }
  const isValid = Object.keys(errors).length === 0;
  return { errors, isValid };
};

export const validateStepTwo = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.email)) {
    errors.email = "Мэйл хаягаа оруулна уу";
  } else if (!isEmail(formValues.email)) {
    errors.email = "Зөв мэйл хаяг оруулна уу";
  }

  if (isEmpty(formValues.phoneNumber)) {
    errors.phoneNumber = "Утасны дугаараа оруулна уу";
  } else if (!isPhoneNumber(formValues.phoneNumber)) {
    errors.phoneNumber = "8 оронтой дугаар оруулна уу";
  }

  if (isEmpty(formValues.password)) {
    errors.password = "Нууц үгээ оруулна уу";
  } else if (formValues.password.length < 6) {
    errors.password = " 6 оронтой тоо оруулна уу";
  }

  if (isEmpty(formValues.confirmPassword)) {
    errors.confirmPassword = "Нууц үгээ давтан оруулна уу";
  } else if (formValues.password !== formValues.confirmPassword) {
    errors.confirmPassword = "Нууц үгээ давтаж оруулна уу";
  }
  const isValid = Object.keys(errors).length === 0;
  return { errors, isValid };
};

export const validateStepThree = (formValues) => {
  const errors = {};

  if (isEmpty(formValues.birthday)) {
    errors.birthday = "Төрсөн огноогоо оруулна уу";
  } else {
    const today = new Date();
    const birthDate = new Date(formValues.birthday);

    if (birthDate > today) {
      errors.birthday = "Төрсөн огноо ирээдүйн огноо байж болохгүй";
    } else {
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      if (age <= 18) {
        errors.birthday = "Та 18 ба түүнээс дээш настай байх ёстой.";
      }
    }

    if (!formValues.profile) {
      errors.profile = "Профайл зургаа оруулна уу";
    }
  }

  const isValid = Object.keys(errors).length === 0;
  return { errors, isValid };
};
