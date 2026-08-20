import { useState } from "react";
import EmployeeForm from "./EmployeeForm";
import EmployeeData from "./EmployeeData";

function App() {
  const [showForm, setshowForm] = useState(false)

  const [employeeDetails, setemployeeDetails] = useState({
    ID: '',
    First_Name: '',
    Last_Name: '',
    Email: '',
    Date_Of_Birth: '',
    Date_Of_Boarding: '',
    Profile_Image: '',
    Aadhaar_Number: '',
  })




  const employee_Details_Handler = (e)=>{
    setemployeeDetails((previousDetails)=>({
      ...previousDetails,
      [e.target.name]: e.target.value
    }))
  }




  const submittingData = ()=>{

    const existingEmail = employees.some(
      employee=>employee.Email === employeeDetails.Email
    );

    if (existingEmail) {
      alert('Email already exists');
      return;
    }

    const existingAadhaar = employees.some(
      employee=>employee.Aadhaar_Number === employeeDetails.Aadhaar_Number
    );
    if (existingAadhaar) {
      alert('Aahaar already exists');
      return;
    }
    
  setemployees(previous=> {
  const newEmployees = [...previous, employeeDetails];

  localStorage.setItem("employees", JSON.stringify(newEmployees));

  return newEmployees;
})}



  const[employees, setemployees]= useState(() => {

  const savedEmployees = localStorage.getItem("employees");

  if (savedEmployees) {
    return JSON.parse(savedEmployees);
  }

  return [];
})





  return (
    <div>
      
      
      <button  onClick={()=>setshowForm(true)} > <a target="_blank"> Add Employee</a></button>

      {
        showForm === true?  <EmployeeForm   handler = {employee_Details_Handler}  submitHandler={submittingData}/> : showForm 
      }

      {/* ID = {employeeDetails["ID"]}
      First Name = {employeeDetails["First_Name"]}
      Last Name = {employeeDetails["Last_Name"]} */}

            
      <EmployeeData employees={employees}/>

      {/* {
        submitted === true ? <EmployeeData/>: submitted
      } */}


    </div>
  );
}

export default App;