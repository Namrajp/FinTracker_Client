import { useState } from 'react';



 const  useForm = (initialState) => {
      const [form, setForm] = useState({initialState});
      
    const handleChange = (e) => {
        const { name, value } = e.target;
        // console.log(name, value);
        setForm({
        ...form,
        [name]: value,
        });
  };


  return {
    form, setForm, handleChange: (e) => handleChange(e, form, setForm)
  }
}

export default useForm;