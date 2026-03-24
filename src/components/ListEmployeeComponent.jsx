import React, {useEffect, useState} from 'react'
import { deleteEmployee, listEmployees } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom'

const ListEmployeeComponent = () => {
    
   const[employees,setEmployees]= useState([])
   const navigator=useNavigate();


   useEffect(() =>{
    getAllEmployees();
   },[])

   function getAllEmployees(){
      listEmployees().then((response)=>{
        console.log(response.data);
        setEmployees(response.data);
    }).catch(error=>{
        console.error(error);
    })
   }

   function addNewEmployee(){
    navigator('/add-employee')
   }

   function updateEmployee(id){
    navigator(`/edit-employee/${id}`)

   }

   function removeEmployee(id){
    console.log(id);

    deleteEmployee(id).then((response)=>{

        getAllEmployees();

    }).catch(error=>{
        console.error(error);
    })
   }

    // const dummyData=[
    //     {
    //         "id":1,
    //         "firstName":"Anjali",
    //         "lastName":"Jangra",
    //         "email":"anjali@gmail.com"
    //     },
    //      {
    //         "id":2,
    //         "firstName":"Kajal",
    //         "lastName":"Roy",
    //         "email":"kajal@gmail.com"
    //     },
    //      {
    //         "id":3,
    //         "firstName":"Muskan",
    //         "lastName":"Yadu",
    //         "email":"muskan@gmail.com"
    //     },
    //      {
    //         "id":4,
    //         "firstName":"Vansh",
    //         "lastName":"Jangra",
    //         "email":"vansh@gmail.com"
    //     },
    //      {
    //         "id":5,
    //         "firstName":"Divesh",
    //         "lastName":"Sharma",
    //         "email":"divesh@gmail.com"
    //     }
    // ]

    function addNewEmployee(){

        navigator('/add-employee')
    }
  return (
    <div className='container'>
        <h2 className='text-center'>List Of Employees</h2>
        <div className='text-start'>
            <button className='btn btn-primary mb-2' onClick={addNewEmployee}>Add Employee</button>
        </div>
        
        <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                    <th>Employee Id</th>
                    <th>Employee First Name</th>
                    <th>Employee Last Name</th>
                    <th>Employee Email Id</th>
                    <th>Actions</th>

                </tr>
            </thead>
            <tbody>
                {
                    // dummyData.map(employee =>
                         employees.map(employee =>
                        <tr key={employee.id}>
                            <td>{employee.id}</td> 
                            <td>{employee.firstname}</td>
                            <td>{employee.lastname}</td>
                            <td>{employee.email}</td>
                            <td>
                                <button className='btn btn-info' onClick={()=>updateEmployee(employee.id)}>Update</button>
                                  <button className='btn btn-danger' onClick={()=>removeEmployee(employee.id)}
                                    style={{marginLeft:'10px'}}
                                    >Delete</button>
                                  
                            
                            </td>
                            
                              
                        </tr>

                    )
                }
                
            </tbody>
        </table>
    </div>
  )
}

export default ListEmployeeComponent
