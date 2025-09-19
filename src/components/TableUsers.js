import axios from 'axios';
import {fetchAllUser} from '../services/UserService';
import { useEffect, useState } from 'react';
import Table from 'react-bootstrap/Table';
const TableUsers = (props) => {

    const [listUsers, setListUsers] = useState([])
    const getUsers = async()=> {
            let res = await fetchAllUser();
            console.log('check ',res)
            if(res && res.data){
                setListUsers(res.data)
            }
        } 
    useEffect(()=> {        
        getUsers()
    },[])
    

    console.log(listUsers)
    return(<>
    
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {listUsers && listUsers.length > 0 && listUsers.map((item, index) => {
            return(
            <tr key={'user'+index}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.username}</td>
                <td>{item.email}</td>
            </tr>)
        })}
      </tbody>
    </Table></>)
}

export default TableUsers;