import React, { use, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { createUser } = use(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const term = e.target.terms.checked;
    console.log(email, password);

    const passwordPattern = /^.{6,}$/;
    if (!passwordPattern.test(password)) {
      setError('password must be 6 character or longer');
      return;
    }
    //reset status: success or error
    setError("");
    setSuccess(false);

    if (!term) {
      setError('Please accept our terms and conditions');
      return;
    }
    createUser(email, password)
      .then((result) => {
        console.log(result.user);
        setSuccess(true);
        e.target.reset();
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
      });
  };
  return (
    <div className="card bg-base-100 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-center">Register</h1>
        <form onSubmit={handleRegister}>
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Your Name"
            />
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <label className="label">
              <input type="checkbox" name="terms" className="checkbox" /> Accept our terms & conditions
            </label>
            <button className="btn btn-neutral mt-4">Register</button>
          </fieldset>
          {error && <p className="text-red-500">{error}</p>}
          {success && <p className="text-green-500">Account created successfully.</p>}
        </form>
        <p>
          already have an account? Please
          <Link className="text-blue-500 hover:underline" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
