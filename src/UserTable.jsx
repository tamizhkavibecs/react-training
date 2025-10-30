// src/components/UserTable.js
import React, { useContext } from 'react';
import { UserContext } from './UserProvider';

const UserTable = () => {
    const { users, loading } = useContext(UserContext);

    if (loading) return <p>Loading users...</p>;

    return (
        <div className="container mt-4">
            <h3 className="mb-3">User List using COntextAPI</h3>
            <table className="table table-bordered table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>City</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.address.city}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserTable;
