const validateLogin = (values) => {
  let errors = {};

  if (!values.email.trim()) {
    errors.email = "Email required";
  }

  if (!values.email.match(/\w+@\w+\.(com|net|org)/)) {
    errors.email = "Invalid email";
  }

  if (!values.password.trim()) {
    errors.password = "Password required";
  }

  if (values.password.trim().length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  return errors;
};

export default validateLogin;
