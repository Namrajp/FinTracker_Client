import React from 'react'
import { Button, Form } from 'react-bootstrap';
import { CustomInput } from './CustomInput';

const initialState = {
    type: "",
    title: "",
    amount: "",
    tdate: "",
};

export const TransactionForm = () => {
    const fields = [
        {
      label: "Type",
      name: "type",
      type: "text",
      required: true,
      placeholder: "",
    },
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
      name: "tdate",
      type: "date",
      required: true,
      value: form.tdate,
    },
  ];

   const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(form);
   }
  return (
     <div
      className="border rounded p-4"
    >
      <h3>Add new Transaction</h3>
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

