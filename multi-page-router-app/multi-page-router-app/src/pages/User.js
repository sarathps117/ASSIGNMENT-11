import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const User = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        setUser(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center mt-5">Loading user data...</div>;
  if (!user) return <div className="text-center mt-5 text-danger">User not found!</div>;

  return (
    <div className="container mt-4 text-center">
      <h1>User Details</h1>
      <div className="card mx-auto mt-3" style={{ maxWidth: "400px" }}>
        <div className="card-body">
          <h5 className="card-title">{user.name}</h5>
          <p className="card-text"><strong>Email:</strong> {user.email}</p>
          <p className="card-text"><strong>Phone:</strong> {user.phone}</p>
        </div>
      </div>
    </div>
  );
};

export default User;
