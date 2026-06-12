import React from "react";
import { useSearchParams } from "react-router-dom";
import users from "../data/users";

function Users() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;

  const itemsPerPage = 5;

  const startIndex = (page - 1) * itemsPerPage;
  const currentUsers = users.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalPages = Math.ceil(
    users.length / itemsPerPage
  );

  const handlePrevious = () => {
    if (page > 1) {
      setSearchParams({ page: page - 1 });
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      setSearchParams({ page: page + 1 });
    }
  };

  return (
    <div className="container py-5">

      <div className="header-section text-center mb-5">
        <h1>👨‍💼 Employee Directory</h1>
        <p>
          Manage and explore team members
        </p>
      </div>

      <div className="row g-4">
        {currentUsers.map((user) => (
          <div
            className="col-md-6 col-lg-4"
            key={user.id}
          >
            <div className="card employee-card h-100">

              <div className="card-body text-center">

                <div className="avatar">
                  {user.name.charAt(0)}
                </div>

                <h5>{user.name}</h5>

                <p className="role">
                  {user.role}
                </p>

                <p>📧 {user.email}</p>

                <p>📍 {user.city}</p>

                <span
                  className={`badge ${
                    user.status === "Active"
                      ? "bg-success"
                      : "bg-danger"
                  }`}
                >
                  {user.status}
                </span>

              </div>

            </div>
          </div>
        ))}
      </div>

      <div className="pagination-box mt-5">

        <button
          className="btn btn-outline-light"
          disabled={page === 1}
          onClick={handlePrevious}
        >
          ← Previous
        </button>

        <span className="page-text">
          Page {page} of {totalPages}
        </span>

        <button
          className="btn btn-light"
          disabled={page === totalPages}
          onClick={handleNext}
        >
          Next →
        </button>

      </div>

    </div>
  );
}

export default Users;