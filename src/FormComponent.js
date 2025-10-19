import React from "react";
import useForm from "./hooks/useForm";

function FormComponent() {
  const { values, handleChange, resetForm } = useForm({
    name: "",
    email: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", values);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Custom Hook Form</h2>
      <input
        name="name"
        value={values.name}
        onChange={handleChange}
        placeholder="Enter name"
      />
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
        placeholder="Enter email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default FormComponent;
