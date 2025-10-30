
import React from 'react';
import BookData from './BookData';
import './BookList.css';

function BookList() {
    const books = BookData();

    return (
        <>
            <h2 className="text-center text-warning mt-3">Book List</h2>
            <div className="container mt-4">
                <div className="row">
                    {books.map((book) => (
                        <div key={book.id} className="col-md-4 mb-4 d-flex justify-content-center">
                            <div className="card shadow-sm" style={{ width: '18rem' }}>
                                <img
                                    src={book.image}
                                    className="card-img-top"
                                    alt={book.name}
                                    style={{ height: '250px', objectFit: 'contain', padding: '10px' }}
                                />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title text-primary">{book.name}</h5>
                                    <p className="card-text text-danger fw-bold">₹{book.price}</p>
                                    <div className="d-flex justify-content-between mt-auto">
                                        <button className="btn btn-sm btn-outline-success">Add to Cart</button>
                                        <button className="btn btn-sm btn-outline-primary">More Details</button>

                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default BookList;
