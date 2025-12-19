export const isEmpty = (value) => !value.trim();

export const emailRegex = (email) =>
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

export const phoneRegex = (phonenumber) => /^\+?\d{8}$/.test(phonenumber);
