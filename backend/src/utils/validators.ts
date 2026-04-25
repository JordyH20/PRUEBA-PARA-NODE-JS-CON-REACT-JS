export const validateUsername = (username: string) => {
  const regex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,20}$/;
  return regex.test(username);
};

export const validatePassword = (password: string) => {
  const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[^\s]{8,}$/;
  return regex.test(password);
};

export const validateIdentification = (id: string) => {
  if (!/^\d{10}$/.test(id)) return false;
  return !/(\d)\1{3}/.test(id); // evita 4 repetidos
};