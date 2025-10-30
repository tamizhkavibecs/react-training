import React from 'react';
import { useForm } from 'react-hook-form';

export default function ProductRegisterForm() {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onProductFormSubmit = (formDataObj) => {
        console.log(formDataObj);
    };

    return (
        <>
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <form className="p-4 border rounded shadow-sm bg-light" onSubmit={handleSubmit(onProductFormSubmit)}>
                            <h4 className="mb-4 text-center">Product Registration</h4>

                            {/* Product Name */}
                            <div className="form-group mb-3">
                                <label htmlFor="productName">Product Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Product Name"
                                    {...register('productName', {
                                        required: true,
                                        pattern: /^[a-zA-Z\s]{3,30}$/i
                                    })}
                                />
                                {errors.productName?.type === 'required' && <p className='text-danger'>* Product Name is required</p>}
                                {errors.productName?.type === 'pattern' && <p className='text-danger'>* Product Name must be 3–30 letters only</p>}
                            </div>

                            {/* Price */}
                            <div className="form-group mb-3">
                                <label htmlFor="price">Price</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Enter Price"
                                    {...register('price', {
                                        required: true,
                                        min: 0
                                    })}
                                />
                                {errors.price?.type === 'required' && <p className='text-danger'>* Price is required</p>}
                                {errors.price?.type === 'min' && <p className='text-danger'>* Price must be a positive number</p>}
                            </div>

                            {/* Category */}
                            <div className="form-group mb-3">
                                <label htmlFor="category">Category</label>
                                <select
                                    className="form-control"
                                    {...register('category', { required: true })}
                                >
                                    <option value="">Select Category</option>
                                    <option value="Electronics">Groceries</option>
                                    <option value="Clothing">Clothing</option>
                                    <option value="Books">Books</option>
                                    <option value="Home">Home</option>
                                </select>
                                {errors.category && <p className='text-danger'>* Category is required</p>}
                            </div>

                            <button type="submit" className="btn btn-success w-100">Register Product</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
