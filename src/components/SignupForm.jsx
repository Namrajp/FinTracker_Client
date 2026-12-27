import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { CustomInput } from "./CustomInput";
// import { useState } from "react";
import { toast } from "react-toastify";
import { postNewUser } from "../helpers/axiosHelper";
import useForm from "../hooks/useForm";

const initialState = {
 name: "",
 email: "",
 password: "",
 confirmPassword: "",
}
export const SignupForm = () => {
  const { form, setForm, handleChange} = useForm({initialState})
  // const [form, setForm] = useState({});
  const fields = [
    {
      label: "Name",
      name: "name",
      type: "text",
      required: true,
      placeholder: "Enter name",
      value: form.name
    },

    {
      label: "Email",
      name: "email",
      type: "email",
      required: true,
      placeholder: "Enter email",
      value: form.email
    },

    {
      label: "Password",
      name: "password",
      type: "password",
      required: true,
      placeholder: "Enter password",
      value: form.password
    },
    {
      label: "Confirm Password",
      name: "confirmPassword",
      type: "password",
      required: true,
      placeholder: "Re-enter password",
      value: form.confirmPassword
    },
  ];

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   // console.log(name, value);
  //   setForm({
  //     ...form,
  //     [name]: value,
  //   });
  // };

  const handleSubmit = async (event) => {
    event.preventDefault();
    // console.log(form);
    const { confirmPassword, ...testRest } = form;

    if (confirmPassword != testRest.password) {
      return toast.error("Passwords donot match");
    }

    // const data = await postNewUser(rest);
    const { status, message, user } = await postNewUser(testRest);
    // toast.success(message) or toast.error(message)
    
    status === 'success' && setForm(initialState)
    // if (status === "success") {
    //   toast[status](message);
    //   user.password = undefined;
    //   console.log(user);
    //   setForm({initialState});
    //   console.log(form);
    // }
  };
  return (
    <div className="border rounded p-4">
      <h3>Please fill form to Sign Up</h3>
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
        <Button variant="primary" type="submit" className="w-100">
          Submit
        </Button>
      </Form>
    </div>
  );
};
