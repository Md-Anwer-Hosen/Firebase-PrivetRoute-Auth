import React, { useContext } from "react";
import { Navigate, NavLink, useLocation, useNavigate } from "react-router";
import { AuthContexts } from "../../contexts/AuthContexts";

const Register = () => {
  const { createUser } = useContext(AuthContexts);
  const navigate = useNavigate();
  const location = useLocation();

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    //create  user-->

    createUser(email, password)
      .then(() => {
        navigate(location?.state || "/home");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div className="hero  mt-40">
      <div className="hero-content flex-col ">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl font-bold">Register!</h1>
        </div>
        <div className="card bg-base-100 w-96 shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                placeholder="Name"
                name="name"
              />
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                placeholder="Email"
                name="email"
              />
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                placeholder="Password"
                name="password"
              />

              <button className="btn btn-neutral mt-4 " type="submit">
                Register
              </button>
            </form>
            <p>
              Do you have account ?{" "}
              <span className="text-blue-700">
                <NavLink to={"/login"}>Login</NavLink>
              </span>{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
