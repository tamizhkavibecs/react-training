import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

const BASE_URL = "http://localhost:9090/products"
export default function JsonServer() {
    const [products, setProducts] = useState([])
    const [updateProductId, setProductId] = useState(null)
    const { register, handleSubmit, formState: { errors }, setValue } = useForm()

    //fetch data
    const fetchProducts = async () => {
        try {
            const res = await axios.get(BASE_URL)
            setProducts(res.data)
            console.log(res.data)
        } catch (error) {
            console.error("error getting data :", error)
        }

    }
    useEffect(() => {
        fetchProducts()
    }, [])
    
    //store data
    const onProductFormSubmit = async (formDataObj) => {
        console.log("Form Data:", formDataObj);
        // try {
            // const res = await axios.post(BASE_URL, formDataObj)
            // console.log("Data stored succesfully", res.data)
            // fetchProducts()
        // }     
        try {
            if (updateProductId) {
                const res = await axios.put(`${BASE_URL}/${updateProductId}`, formDataObj);
                setProductId(null);
                console.log("Data successfully updated", res.data)
            } else {
                const res = await axios.post(BASE_URL, formDataObj);
                console.log("Data successfully stored", res.data)
            }
            fetchProducts()
        }
        catch (error) {
            console.error("error while fetching data")
        }
    }
    //edit product
    const handleEdit = (product) => {
        setProductId(product.id);
        setValue('productName', product.productName);
        setValue('price', product.price);
    };

    //delete product
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${BASE_URL}/${id}`);
            console.log("product deleted successfully", id)
            fetchProducts();
        } catch (error) {
            console.error("Error deleting product", error);
        }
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
                            <button type="submit" className="btn btn-success w-100">Add Product</button>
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
                            <th>Name</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.productName}</td>
                                <td>{product.price}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm btn-info" onClick={() => handleEdit(product)}>Edit</button>
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(product.id)}>Delete</button>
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
