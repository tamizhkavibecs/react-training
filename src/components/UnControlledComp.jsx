import React, { useRef } from 'react'

export default function UnControlledComp() {
    const usernameRef = useRef(null)
    const emailRef = useRef(null)
    const passwordRef = useRef(null)
    const confirmPasswordRef = useRef(null)

    const submitHandler = (e) => {
        e.preventDefault()
        const username = usernameRef.current.value;
        const email = emailRef.current.value
        const password = passwordRef.current.value
        const confirmPassword = confirmPasswordRef.current.value
        if (username.length < 6) {
            alert(" username should be atleast 6 letters..")
        } else if (password !== confirmPassword) {
            alert(" Password not match")
        } else {
            console.log({ username, email, password, confirmPassword })
        }
    }
    return (
        <>
            <div className="container mt-5">
                <div classNameName="row justify-content-center">
                    <div className="col-md-6">
                        <form className="p-4 border rounded shadow-sm bg-light" onSubmit={submitHandler}>
                            <h4 className="mb-4 text-center">Register</h4>

                            <div className="form-group mb-3">
                                <label for="username">Username</label>
                                <input type="text" className="form-control" name="username" placeholder="Enter Username" ref={usernameRef} />
                            </div>

                            <div className="form-group mb-3">
                                <label for="exampleInputEmail1">Email address</label>
                                <input type="email" className="form-control" name='email' placeholder="Enter email" ref={emailRef} />
                            </div>

                            <div className="form-group mb-3">
                                <label for="exampleInputPassword1">Password</label>
                                <input type="password" className="form-control" name='password' placeholder="Password" ref={passwordRef} />
                            </div>

                            <div className="form-group mb-4">
                                <label for="exampleInputPassword2">Confirm Password</label>
                                <input type="password" className="form-control" name='confirmPassword' placeholder="Confirm Password" ref={confirmPasswordRef} />
                            </div>

                            <button type="submit" name='submit' className="btn btn-primary w-100" >Submit</button>
                        </form>
                    </div>
                </div>
            </div>

        </>
    )
}
