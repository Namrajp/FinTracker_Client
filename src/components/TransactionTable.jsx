import Table from 'react-bootstrap/Table';
import { useUser } from '../context/UserContext';

export const TransactionTable = () => {
  const { transactions } = useUser();
  console.log(transactions);
  
   return (
    <Table striped bordered hover>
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
      {transactions.length > 0 && transactions.map((t, i) => (

        <tr key={t._id}>
          <td>{i + 1}</td>
           <td>{t.createdAt.slice(0, 10)}</td>
          <td>{t.title}</td>
          {
            t.type?.toLowerCase() === "expenses" && (<>
                        
              <td>-$ {t.amount}</td>
              <td></td>
            </>
          )}
          {t.type?.toLowerCase() === "income" && (<>
                        
              <td></td>
              <td>{t.amount}</td>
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
        {/* <tr className='fw-bold text-end'>
          <td colSpan={3}>Total Balance</td>
          <td colSpan={2}>$ 3990</td>
        </tr> */}
      </tbody>
    </Table>
  );
}
