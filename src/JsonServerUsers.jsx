import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

const BASE_URL = "http://localhost:9090/users"
export default function JsonServerUser() {
    const [users, setUsers] = useState([])
    const [userId, setUserId] = useState(null)
    const { register, handleSubmit, formState: { errors }, setValue } = useForm()

    //fetch data
    const fetchUsers = async () => {
        try {
            const res = await axios.get(BASE_URL)
            setUsers(res.data)
            console.log(res.data)
        } catch (error) {
            console.error("error getting data :", error)
        }

    }
    useEffect(() => {
        fetchUsers()
    }, [])
    //store data
    const onUserFormSubmit = async (formDataObj) => {
        console.log("Form Data:", formDataObj);
        try {
            if (userId) {
                const res = await axios.put(`${BASE_URL}/${userId}`, formDataObj);
                setUserId(null);
                console.log("Data successfully updated", res.data)
            } else {
                const res = await axios.post(BASE_URL, formDataObj);
                console.log("Data successfully stored", res.data)
            }
            fetchUsers()
        }
        catch (error) {
            console.error("error while fetching data")
        }
    }
    //edit product
    const handleEdit = (user) => {
        setUserId(user.id);
        setValue('userName', user.userName);
        setValue('salary', user.salary);
    };

    //delete product
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${BASE_URL}/${id}`);
            console.log("user deleted successfully", id)
            fetchUsers();
        } catch (error) {
            console.error("Error deleting user", error);
        }
    };

    return (
        <>
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <form className="p-4 border rounded shadow-sm bg-light" onSubmit={handleSubmit(onUserFormSubmit)}>
                            <h4 className="mb-4 text-center">User Registration</h4>

                            {/* User Name */}
                            <div className="form-group mb-3">
                                <label htmlFor="userName">User Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter User Name"
                                    {...register('userName', {
                                        required: true,
                                        pattern: /^[a-zA-Z\s]{3,30}$/i
                                    })}
                                />
                                {errors.productName?.type === 'required' && <p className='text-danger'>* username Name is required</p>}
                                {errors.productName?.type === 'pattern' && <p className='text-danger'>* User Name must be 3–30 letters only</p>}
                            </div>

                            {/* salary */}
                            <div className="form-group mb-3">
                                <label htmlFor="salary">Salary</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Enter Salary"
                                    {...register('salary', {
                                        required: true,
                                        min: 1000
                                    })}
                                />
                                {errors.price?.type === 'required' && <p className='text-danger'>* Salary is required</p>}
                                {errors.price?.type === 'min' && <p className='text-danger'>* Salary must be a positive number</p>}
                            </div>
                            <button type="submit" className="btn btn-success w-100">Add User</button>
                        </form>
                    </div>
                </div>
            </div>
            <hr />
            <div className="container mt-4">
                <table className="table table-bordered table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>UserName</th>
                            <th>Salary</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.userName}</td>
                                <td>{user.salary}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm btn-info" onClick={() => handleEdit(user)}>Edit</button>
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(user.id)}>Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
