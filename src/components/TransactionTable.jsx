import Table from 'react-bootstrap/Table';

export const TransactionTable = () => {
   return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Date</th>
          <th>Out</th>
          <th>In</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
           <td>20-03-2026</td>
          <td>Salary</td>
          <td></td>
          <td>$ 3456</td>
        </tr>
        <tr>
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
        </tr>
        <tr className='fw-bold text-end'>
          <td colSpan={3}>Total Balance</td>
          <td colSpan={2}>$ 3990</td>
        </tr>
      </tbody>
    </Table>
  );
}
