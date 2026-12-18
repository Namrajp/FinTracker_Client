import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { CustomInput } from "./CustomInput";
import { useState } from "react";
import { toast } from "react-toastify";

export const SignupForm = () => {
  const [form, setForm] = useState({});

  const fields = [
    {
      label: "name",
      name: "name",
      type: "text",
      required: true,
      placeholder: "Enter name",
    },
    {
      label: "password",
      name: "password",
      type: "password",
      required: true,
      placeholder: "Enter password",
    },
    {
      label: "email",
      name: "email",
      type: "email",
      required: true,
      placeholder: "Enter email",
    },
    {
      label: "confirmPassword",
      name: "confirmPassword",
      type: "password",
      required: true,
      placeholder: "Re-enter password",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(form);
    const { confirmPassword, ...rest } = form;
    if (confirmPassword != rest.password) {
      return toast.error("Passwords donot match");
    }
  };
  return (
    <div className="border rounded p-4">
      <h3>Please fill form to Sign Up</h3>
      <Form onSubmit={handleSubmit}>
        {fields.map((input) => (
          <CustomInput key={input.name} {...input} onChange={handleChange} />
        ))}
        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </div>
  );
};
