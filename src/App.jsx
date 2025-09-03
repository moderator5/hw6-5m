import { useEffect, useState } from "react"
import axios from 'axios'
import './App.css';
import Form from "./components/Form";

export default function App() {
    const [data, setData] = useState([]);

    const getUser = () => {
        axios.get('http://localhost:5000/user')
        .then(({data}) => setData(data))
        .catch((e) => console.log(e))
    }

    useEffect(() => {
        getUser()
    }, [])

    console.log(data);
    
  return (
    <div className="container">

        <Form getUser={getUser} />

        {
            data && 
            data.map((user) => (
                <div key={user.id}>
                    <h2>Name: {user.name}</h2>
                    <h2>age: {user.age}</h2>
                </div>
            ))
        }
    </div>
  )
}
