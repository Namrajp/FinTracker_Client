import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { CustomInput } from "./CustomInput";
import { useState } from "react";
import { toast } from "react-toastify";

import { loginUser } from "../helpers/axiosHelper";

export const SigninForm = () => {
  const [form, setForm] = useState({});

  const fields = [
    {
      label: "Email",
      name: "email",
      type: "email",
      required: true,
      placeholder: "Enter email",
    },

    {
      label: "Password",
      name: "password",
      type: "password",
      required: true,
      placeholder: "Enter password",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    // console.log(name, value);
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // const data = await postNewUser(rest);
    const { status, message, user, accessJWT } = await loginUser(form);
    console.log(user, accessJWT); /// accessJWT IS undefined
    // toast.success(message) or toast.error(message)

    if (status === "success") {
      toast[status](message);
      setForm({});
    }
  };
  return (
    <div
      className="border rounded p-4 m-auto m-auto"
      style={{ maxWidth: 450 + "px" }}
    >
      <h3>Please Log in to see the Dashboard</h3>
      <Form onSubmit={handleSubmit}>
        {fields.map((input) => (
          <CustomInput
            key={input.name}
            {...input}
            value={form[input.name] ?? ""}
            onChange={handleChange}
            className="mb-4"
          />
        ))}
        <Button className="d-grid " variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </div>
  );
};
