import { Container, Row } from 'react-bootstrap';
import './App.scss';
import Header from './components/Header';
import TableUsers from './components/TableUsers';

function App() {
  return (
    <div className='app-container'>
      {/* <Container>
        <Row> */}
          <Header/>
          <Container>          
            <TableUsers/>
          </Container>
        {/* <Row/>
      </Container> */}
    </div>
  );
}

export default App;
