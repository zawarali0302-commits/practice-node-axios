import express from 'express';
import cors from 'cors';

type EmployeeType = {
    id: number;
    name: string;
    salary: number;
    address: {
        city: string;
        country: string;
    }
}

let employees: EmployeeType[] = [
    {
        id: 1,
        name: "zawar",
        salary: 100000,
        address: {
            city: "Lahore",
            country: "Pakistan",
        }
    },
    {
        id: 2,
        name: "zawar",
        salary: 100000,
        address: {
            city: "Lahore",
            country: "Pakistan",
        }
    },
    {
        id: 3,
        name: "zawar",
        salary: 100000,
        address: {
            city: "Lahore",
            country: "Pakistan",
        }
    }
]

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json())
app.use(cors());

app.get('/employees', (req, res) => {
    return res.status(200).json(employees);
})

app.get('/employees/:id', (req,res)=> {
    const employee_id = Number(req.params.id);
    const employee: EmployeeType | undefined = employees.find((emp) => emp.id == employee_id);
    res.status(200).json(employee);
})

app.post('/employees', (req, res) => {
    console.log("in the post method");
    return res.status(201).json({
        message: "employee created successfully!",
        data: {
            id: Date.now(),
            name: "New Employee",
            salary: 50000,
            address: {
                city: "New City",
                country: "New Country",
                
            }

        }
    })
})

app.delete('/employees/:id', (req, res) => {
    const employee_id = Number(req.params.id);
    const employee: EmployeeType | undefined = employees.find((emp) => emp.id == employee_id);
    deleteEmployee(employee_id);

    return res.json({message: "employee deleted successfully!"})
})

app.listen(PORT, () => console.log(`server is running on http://localhost:${PORT}`))


const deleteEmployee = (id:number) => {
    employees = employees.filter((emp) => emp.id != id)
}


// const getEmployeeById = (id:number):EmployeeType | undefined => {
//     return employees.filter((emp) => emp.id == id)[0];

// }

// const di = employees.findIndex((emp) => emp.id === 2);

// employees.splice(di, 1);
