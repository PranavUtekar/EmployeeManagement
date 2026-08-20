
// import { useState } from "react";

import './employeeForm.css'

export default function EmployeeForm(props){


    // const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
const DOB = yesterday.toISOString().split("T")[0];


const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate());
const DOJ = tomorrow.toISOString().split("T")[0];
    
    

    return(
        <div className="Form_Details">

            <form onSubmit={(e)=>{ e.preventDefault()     
                props.submitHandler(true)}} >

            Employee ID: <input type="text" name ="ID" onChange={e=>{props.handler(e)}}/>

            First-Name: <input type="text" name = "First_Name" onChange={e=>{props.handler(e)}}/>

            Last-Name: <input type="text" name = "Last_Name" onChange={e=>{props.handler(e)}}/>

            Email: <input type="email" name='Email' onChange={e=>{props.handler(e)}}/>

            Date-Of-Birth: <input type="date" name = "Date_Of_Birth" max={DOB} onChange={e=>{props.handler(e)}}/>

            Date-Of-Boarding: <input type="date" name = "Date_Of_Boarding" max={DOJ} onChange={e=>{props.handler(e)}}/>

            Profile: <input type="file" size={10}  name = "Profile_Image" onChange={e=>{props.handler(e)}}/>

            Aadhaar Number: <input type="text" name = "Aadhaar_Number" maxLength="12" inputMode='numeric' onChange={e=>{
                e.target.value = e.target.value.replace(/\D/g, ''),
                props.handler(e)
            }}/>

            <button type='submit'>Submit</button>


            </form>


        </div>
    );
}