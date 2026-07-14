
import axios from 'axios'
import React, { useEffect, useState } from 'react'


const ViewLog = () => {

    const [data, changeData] = useState([])

    const fetchData = () => {
        axios.get("http://localhost:3000/view-log")
            .then((response) => {
                changeData(response.data)
            })
            .catch((error) => {
                console.log(error)
            })
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div>
           

            <div className="container mt-4">
                <h2 className="text-center mb-4">
                    <b>VIEW LOGS</b>
                </h2>

                <table className="table table-bordered table-hover table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Semester</th>
                            <th>Course</th>
                            <th>Login Time</th>
                            <th>Logout Time</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((value, index) => (
                            <tr key={index}>
                                <td>{value.name}</td>
                                <td>{value.dept}</td>
                                <td>{value.sem}</td>
                                <td>{value.course}</td>
                                <td>{value.loginTime}</td>
                                <td>{value.logoutTime}</td>
                                <td>{value.date}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    )
}

export default ViewLog