import Table from 'react-bootstrap/Table';
import { useUser } from '../context/UserContext';
import { FaPlus } from "react-icons/fa6";
import { Button, Form } from "react-bootstrap";
import { useEffect, useState } from 'react';

export const TransactionTable = () => {
  const [ displayTran, setDisplayTran ] = useState([])
  const { transactions, handleShow } = useUser();
  useEffect(()=> {
    setDisplayTran(transactions);
  }, [transactions])
  // console.log(transactions);
  
  const balance = displayTran.reduce((acc, t)=> {
    return t.type?.toLowerCase() === "income" ? acc + t.amount : acc - t.amount;
  }, 0)

  const handleOnSearch = e => {
    const { value } = e.target;
    // console.log(value);
    const filteredArg = transactions.filter(({title}) => {
      return title.toLowerCase().includes(value.toLowerCase());
    });

    setDisplayTran(filteredArg);
    
  }
   return (
    <>

    <div className='d-flex justify-content-between pt-3 mb-4'>
      <div>{displayTran.length} transaction(s) found!</div>
      <div>
        <Form.Control type="text" onChange={handleOnSearch}/>
      </div>
      <div>
        <Button onClick={handleShow}><FaPlus /> Add new Transaction</Button>
      </div>
    </div>
    <Table striped  hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Date</th>
          <th>Title</th>
          <th>Out</th>
          <th>In</th>
        </tr>
      </thead>
      <tbody>
      {displayTran.length > 0 && displayTran.map((t, i) => (

        <tr key={t._id}>
          <td>{i + 1}</td>
           <td>{t.createdAt.slice(0, 10)}</td>
          <td>{t.title}</td>
          {
            t.type?.toLowerCase() === "expenses" && (<>
                        
              <td className='out'>-$ {t.amount}</td>
              <td></td>
            </>
          )}
          {t.type?.toLowerCase() === "income" && (<>
                        
              <td></td>
              <td className='in'>{t.amount}</td>
            </>
          )}

        </tr>
      ))}
      

        {/* <tr>
          <td>2</td>
          <td>23-03-2026</td>
          <td>Holiday Shopping</td>
          <td>$ -250</td>
          <td></td>
        </tr>
        <tr>
          <td>3</td>
          <td>26-03-2026</td>
          <td>Found on the street</td>
          <td></td>
          <td>$ 300</td>
        </tr> */}
        <tr className='fw-bold text-end'>
          <td colSpan={3}>Total Balance</td>
          <td colSpan={2}>$ {balance}</td>
        </tr>
      </tbody>
    </Table>

    </>
  );
}
