import { useState, useEffect } from "react";

const useForm = (formFields, setFormFields, callback, validate) => {
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormFields({
      ...formFields,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    setErrors(validate(formFields));
    setIsSubmitting(true);
  };

  useEffect(async () => {
    if (Object.keys(errors).length === 0 && isSubmitting) {
      await callback();
    }
  }, [errors]);

  return {
    handleChange,
    handleSubmit,
    errors,
    setErrors,
  };
};

export default useForm;
