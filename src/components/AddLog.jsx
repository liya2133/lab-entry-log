import axios from 'axios'
import React, { useState } from 'react'


const AddLog = () => {

    const [input, changeInput] = useState({
        name: "",
        dept: "",
        sem: "",
        course: "",
        loginTime: "",
        logoutTime: "",
        date: ""
    })

    const inputHandler = (event) => {
        changeInput({ ...input, [event.target.name]: event.target.value })
    }

    const readValue = () => {
        console.log(input)

        axios.post("http://localhost:3000/add-data", input)
            .then((response) => {
                console.log(response.data)
                alert("Log Added Successfully")

                changeInput({
                    name: "",
                    dept: "",
                    sem: "",
                    course: "",
                    loginTime: "",
                    logoutTime: "",
                    date: ""
                })
            })
            .catch((error) => {
                console.log(error)
                alert("Error while adding log")
            })
    }

    return (
        <div>
            

            <div className="container mt-4">
                <div className="row">
                    <div className="col-12">

                        <h2 className="text-center mb-4">
                            <b>ADD LOG</b>
                        </h2>

                        <div className="row g-3">

                            <div className="col-md-6">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="name"
                                    value={input.name}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Department</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="dept"
                                    value={input.dept}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Semester</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="sem"
                                    value={input.sem}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Course</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="course"
                                    value={input.course}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Login Time</label>
                                <input
                                    type="time"
                                    className="form-control"
                                    name="loginTime"
                                    value={input.loginTime}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Logout Time</label>
                                <input
                                    type="time"
                                    className="form-control"
                                    name="logoutTime"
                                    value={input.logoutTime}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="date"
                                    value={input.date}
                                    onChange={inputHandler}
                                />
                            </div>

                            <div className="col-12">
                                <button
                                    className="btn btn-success"
                                    onClick={readValue}
                                >
                                    Submit
                                </button>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddLog