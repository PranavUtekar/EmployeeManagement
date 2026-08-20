
// import { useState } from "react";

import './employeeForm.css'

export default function EmployeeForm(props){

    
    

    return(
        <div className="Form_Details">

            <form onSubmit={(e)=>{ e.preventDefault()     
                props.submitHandler(true)}} >

            Employee ID: <input type="text" name ="ID" onChange={e=>{props.handler(e)}}/>

            First-Name: <input type="text" name = "First_Name" onChange={e=>{props.handler(e)}}/>

            Last-Name: <input type="text" name = "Last_Name" onChange={e=>{props.handler(e)}}/>

            Email: <input type="text" name='Email' onChange={e=>{props.handler(e)}}/>

            Date-Of-Birth: <input type="date" name = "Date_Of_Birth" onChange={e=>{props.handler(e)}}/>

            Date-Of-Boarding: <input type="date" name = "Date_Of_Boarding" onChange={e=>{props.handler(e)}}/>

            Profile: <input type="file" size={10}  name = "Profile_Image" onChange={e=>{props.handler(e)}}/>

            Aadhaar Number: <input type="number" name = "Aadhaar_Number" maxLength="12" onChange={e=>{props.handler(e)}}/>

            <button type='submit'>Submit</button>


            </form>


        </div>
    );
}