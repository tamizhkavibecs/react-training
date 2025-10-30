import React from 'react';
import { useForm } from 'react-hook-form';

export default function ReactHookForm() {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onUserFormSubmit = (formDataObj) => {
        console.log(formDataObj);
    };

    return (
        <>
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <form className="p-4 border rounded shadow-sm bg-light" onSubmit={handleSubmit(onUserFormSubmit)}>
                            <h4 className="mb-4 text-center">User details</h4>

                            {/* Username Field */}
                            <div className="form-group mb-3">
                                <label htmlFor="username">Username</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Username"
                                    {...register('username', {
                                        required: true,
                                        pattern: /^[a-zA-Z\s]{5,15}$/i
                                    })}
                                />
                                {errors.username?.type === 'required' && <p className='text-danger'>* Username is required</p>}
                                {errors.username?.type === 'pattern' && <p className='text-danger'>* Username must be 5–15 letters only</p>}
                            </div>

                            {/* Email Field */}
                            <div className="form-group mb-3">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter Email"
                                    {...register('email', {
                                        required: true,
                                        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                                    })}
                                />
                                {errors.email?.type === 'required' && <p className='text-danger'>* Email is required</p>}
                                {errors.email?.type === 'pattern' && <p className='text-danger'>* Invalid email format</p>}
                            </div>

                            {/* Salary Field */}
                            <div className="form-group mb-3">
                                <label htmlFor="salary">Salary</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Enter Salary"
                                    {...register('salary', {
                                        required: true,
                                        min: 0
                                    })}
                                />
                                {errors.salary?.type === 'required' && <p className='text-danger'>* Salary is required</p>}
                                {errors.salary?.type === 'min' && <p className='text-danger'>* Salary must be a positive number</p>}
                            </div>

                            <button type="submit" className="btn btn-primary w-100">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
