import React from 'react'
import { useEffect, useState } from 'react';
function Products() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        console.log("products 1", data);
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  return (
    <>
      <h2 className='text-primary text-center'>Products From API</h2>
      <div className="container my-4">
        <div className="row">
          {products.map((product) => (
            <div key={product.id} className="col-md-4 mb-4">
              <div className="card shadow-sm" style={{ height: '100%' }}>
                <div className="card-img-top" style={{ height: '200px', overflow: 'hidden' }}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-100 h-100"
                    style={{ objectFit: 'contain', padding: '10px' }}
                  />
                </div>
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title text-primary">{product.title}</h6>

                  <p
                    className="card-text text-secondary"
                    style={{ fontSize: '0.85rem', minHeight: '40px' }}
                    title={product.description}
                  >
                    {product.description.length > 80
                      ? product.description.slice(0, 80) + '...'
                      : product.description}
                  </p>

                  <p className="card-text text-danger fw-bold mb-2">₹{product.price}</p>
                  <div className="card-footer mt-auto">
                    <div className="d-flex justify-content-between">
                      <button className="btn btn-outline-primary btn-sm">Add to Cart</button>
                      <button className="btn btn-outline-secondary btn-sm">More Details</button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </>
  )
}

export default Products