// Users.js
import React from 'react';
import UserData from './UserData';

function Users() {
  const users = UserData();

  return (
    <div className="App">
      <h2 className="text-center text-info mt-5">User Details</h2>
      <div className="table-responsive mx-5 mt-3">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Salary</th>
              <th scope="col">Designation</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <th scope="row">{user.id}</th>
                <td>{user.name}</td>
                <td>₹{user.salary}</td>
                <td>{user.designation}</td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-info">Edit</button>
                    <button className="btn btn-sm btn-danger">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
