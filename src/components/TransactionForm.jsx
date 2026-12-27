import React from 'react'
import { Button, Form } from 'react-bootstrap';
import { CustomInput } from './CustomInput';
import useForm from '../hooks/useForm';
import { postNewTransaction } from '../helpers/axiosHelper';
import {toast} from 'react-toastify';
import { useUser } from '../context/UserContext';

const initialState = {
    type: "",
    title: "",
    amount: "",
    tDate: "",
};

export const TransactionForm = () => {
      const { form, setForm, handleChange} = useForm({initialState})
      const { getTransactions, handleClose } = useUser()
    const fields = [

    {
      label: "Title",
      name: "title",
      type: "text",
      required: true,
      placeholder: "Salary",
      value: form.title,
    },

    {
      label: "Amount",
      name: "amount",
      type: "number",
      required: true,
      placeholder: "150",
      value: form.amount,
    },
        {
      label: "Transaction Date",
      name: "tDate",
      type: "date",
      required: true,
      value: form.tDate,
    },
  ];


   const handleSubmit = async (event) => {
    event.preventDefault();
    // console.log(form);'
    const pending =  postNewTransaction(form);
    toast.promise(pending, {
      pending: "please wait ...",
    })
    const {status, message} = await pending;
    toast[status](message)

    if (status === 'success') {
    setForm(initialState)
    getTransactions()
    handleClose()
    }


   }
  return (

     <div
      className="border rounded p-4"
    >
      <h3>Add new Transaction</h3>
    
     <Form onSubmit={handleSubmit}>

        <Form.Group className="mb-3">

          <Form.Label>Type</Form.Label>

          <Form.Select name="type" onChange={handleChange} required>
            <option value="">-- Select  --</option>
            <option value="income">Income</option>
            <option value="expenses">Expenses</option>
          </Form.Select>

        </Form.Group>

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

