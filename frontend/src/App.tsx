import { useEffect, useState } from "react";
import api from './axios'



type EmployeeType = {
  id: number;
  name: string;
  salary: number;
  address: {
    city: string;
    country: string;
  }
}



function App() {
  const [employees, setEmployees] = useState<EmployeeType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await api.get('/employees');
      await new Promise(resolve => setTimeout(resolve, 2000));
      setEmployees(response.data)
    } catch (error) {
      console.error("error fetching user", error);
      setError("Failed to fetch employees. Please try again later.")
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    document.title = "My App";
    fetchData();
  }, [])

  const handleClick = () => {
    setEmployees([]);
    fetchData();
  }


  return (
    <>
      <h1 className="bg-red-400">This is the frontend App</h1>
      <button className="px-4 py-2 bg-blue-500 text-white rounded"
        disabled={isLoading} onClick={handleClick}
      >Fetch Employees</button>

      {isLoading && <p>Loading...</p>}

      {error && <p className="bg-red-500">{error}</p>}


      {!isLoading && (employees.length > 0 ? (
        <ul>
          {employees.map((employee) => (
            <li>
              <h1>Name: {employee.name}</h1>
              <h1>Salary: {employee.salary}</h1>
              <h1>Address: {employee.address.city}, {employee.address.country}</h1>
            </li>
          ))}
        </ul>
      ) : (<p>no employees found</p>)
      )
      }
    </>
  )
}

export default App
