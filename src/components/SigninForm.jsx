import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { CustomInput } from "./CustomInput";
import { useEffect } from "react";
import { toast } from "react-toastify";

import { loginUser } from "../helpers/axiosHelper";
import { useUser } from "../context/UserContext"
import useForm from "../hooks/useForm";
import { useNavigate, useLocation } from "react-router-dom";

const initialState = {
  email: "",
  password: ""
}
export const SigninForm = () => {
  const location = useLocation()
  // console.log(location);
  
  const goTo = location?.state?.from?.pathname || "/dashboard"
  const navigate = useNavigate();
  const { user, setUser } = useUser();
    const { form, handleChange} = useForm({initialState})

  // const [form, setForm] = useState({});

  useEffect(()=> {
        user?._id && navigate(goTo);

  }, [user?._id, navigate, goTo])
  const fields = [
    {
      label: "Email",
      name: "email",
      type: "email",
      required: true,
      placeholder: "Enter email",
      value: form.email,
    },

    {
      label: "Password",
      name: "password",
      type: "password",
      required: true,
      placeholder: "Enter password",
      value: form.password
    },
  ];


  const handleSubmit = async (event) => {
    event.preventDefault();

    // const data = await postNewUser(rest);
    // const pendingResp =  loginUser(form);

    // console.log(loggedInUser, accessJWT); /// accessJWT IS undefined
    // toast.success(message) or toast.error(message)

    const responsePromise = Promise.all([
  loginUser(form),
  new Promise((resolve) => setTimeout(resolve, 2500)),
]).then(([response]) => response);

       const pendingResp = await toast.promise(responsePromise, {
          pending: "please wait ...",
            success: "Login successful",
            error: "Login failed",
        });
        
        const{ status, message, user:loggedInUser , accessJWT } = await pendingResp;
    if (status === 200) {
      toast.success(message);
      setUser(loggedInUser);
      localStorage.setItem("accessJWT", accessJWT);
            // localStorage.setItem("userInfo", JSON.stringify(loggedInUser));
      // setForm({});
    }
  };
  return (
    <div
      className="border rounded p-4 m-auto"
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
