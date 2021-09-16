const validateHousing = (values) => {
  let errors = {};

  if (!values.mortgage.trim()) {
    errors.mortgage = "Mortgage required";
  }

  if (!values.homeOwnersInsurance.trim()) {
    errors.homeOwnersInsurance = "Home owners insurance required";
  }

  if (!values.propertyTax.trim()) {
    errors.propertyTax = "Property tax required";
  }

  return errors;
};

export default validateHousing;
