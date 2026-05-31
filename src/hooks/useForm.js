import { useState } from 'react';

export const useForm = (initialState, validate, onSuccess) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Custom logic for phone input
    if (name === 'phone') {
        const sanitizedValue = value.replace(/[^0-9+ ]/g, '');
        setValues({ ...values, [name]: sanitizedValue });
    } else {
        setValues({ ...values, [name]: value });
    }
    
    // Clear error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      onSuccess();
    }
  };

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    setValues,
    setIsSubmitting
  };
};
