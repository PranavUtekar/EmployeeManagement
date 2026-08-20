import './employeeData.css'

function EmployeeData(props) {

  return (
    <div>

      <table className='Employee_Table'>

        <thead>
          <tr>
            <th>Employee ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Date Of Birth</th>
            <th>Date Of Joining</th>
            <th>Profile Picture</th>
            <th>Adhaar Number</th>
          </tr>
        </thead>

        <tbody>

          {
            props.employees.map((employee, index) => {

              return (
                <tr key={index}>

                  <td>{employee.ID}</td>
                  <td>{employee.First_Name}</td>
                  <td>{employee.Last_Name}</td>
                  <td>{employee.Email}</td>
                  <td>{employee.Date_Of_Birth}</td>
                  <td>{employee.Date_Of_Boarding}</td>
                  <td>{employee.Profile_Image}</td>
                  <td>{employee.Aadhaar_Number}</td>

                </tr>
              )

            })
          }

        </tbody>

      </table>

    </div>
  )
}

export default EmployeeData