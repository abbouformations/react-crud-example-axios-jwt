import React, { useState } from "react";
import { useForm } from "react-hook-form";
import AuthService from "../services/auth.service";
import login from "../images/login.png";
import { isEmail } from "validator";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [successful, setSuccessful] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = (data) => {
    setMessage("");
    setSuccessful(false);

    AuthService.register(data.username, data.password, data.email).then(
      (response) => {
        setMessage(response.data);
        setSuccessful(true);
      },
      (error) => {
        const resMessage =
          error?.response?.data?.message ||
          error.message ||
          error.toString();

        setMessage(resMessage);
        setSuccessful(false);
      }
    );
  };

  return (
    <div className="col-md-12">
      <div className="card card-container">
        <img src={login} alt="profile-img" className="profile-img-card" />

        <form onSubmit={handleSubmit(onSubmit)}>
          {!successful && (
            <>
              <div className="form-group">
                <label>Username</label>
                <input
                  className="form-control"
                  {...register("username", {
                    required: "This field is required!",
                    minLength: {
                      value: 3,
                      message: "Min 3 characters",
                    },
                    maxLength: {
                      value: 20,
                      message: "Max 20 characters",
                    },
                  })}
                />
                {errors.username && (
                  <div className="alert alert-danger">
                    {errors.username.message}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  className="form-control"
                  {...register("email", {
                    required: "This field is required!",
                    validate: (value) =>
                      isEmail(value) || "Invalid email",
                  })}
                />
                {errors.email && (
                  <div className="alert alert-danger">
                    {errors.email.message}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  className="form-control"
                  {...register("password", {
                    required: "This field is required!",
                    minLength: {
                      value: 6,
                      message: "Min 6 characters",
                    },
                    maxLength: {
                      value: 40,
                      message: "Max 40 characters",
                    },
                  })}
                />
                {errors.password && (
                  <div className="alert alert-danger">
                    {errors.password.message}
                  </div>
                )}
              </div>

              <div className="form-group">
                <button className="btn btn-primary btn-block">
                  Sign Up
                </button>
              </div>
            </>
          )}

          {message && (
            <div className="form-group">
              <div
                className={
                  successful
                    ? "alert alert-success"
                    : "alert alert-danger"
                }
              >
                {message}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Register;