import React from 'react'
import { useForm } from 'react-hook-form'

export default function ReactHookFormComp() {
    const { register, handleSubmit, formState: { errors } } = useForm()

    const onUserFormSubmit = (formDataObj) => {
        console.log(formDataObj)
    }

    return (
        <>
            <div className="container mt-5">
                <div classNameName="row justify-content-center">
                    <div className="col-md-6">
                        <form className="p-4 border rounded shadow-sm bg-light" onSubmit={handleSubmit(onUserFormSubmit)}>
                            <h4 className="mb-4 text-center">Register</h4>

                            <div className="form-group mb-3">
                                <label for="username">Username</label>
                                <input type="text" className="form-control" placeholder="Enter Username" {...register('username', { required: true, pattern: /^[a-zA-Z\s]{5,15}$/i })} />
                                {errors.username?.type === 'required' && <p className='text text-danger'>* UserName is required</p>}
                                {errors.username?.type === 'pattern' && <p className='text text-danger'>* UserName is invalid</p>}
                            </div>
                            <button type="submit" name='submit' className="btn btn-primary w-100" >Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
