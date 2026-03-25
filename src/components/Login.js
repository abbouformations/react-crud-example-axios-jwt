import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../services/auth.service";
import login from "../images/login.png";
import { useForm } from "react-hook-form";

const Login = (props) => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = (data) => {
    setLoading(true);
    setMessage("");

    AuthService.login(data.username, data.password).then(
      () => {
        setLoading(false);
        props.setCurrentUser(AuthService.getCurrentUser());
        navigate("/home");
      },
      (error) => {
        const resMessage =
          error?.response?.data?.message ||
          error.message ||
          error.toString();

        setLoading(false);
        setMessage(resMessage);
      }
    );
  };

  return (
    <div className="col-md-12">
      <div className="card card-container">
        <img src={login} alt="profile-img" className="profile-img-card" />

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Login</label>
            <input
              type="text"
              className="form-control"
              {...register("username", { required: true })}
            />
            {errors.username && (
              <div className="alert alert-danger">
                This field is required!
              </div>
            )}
          </div>

          <div className="form-group">
            <label>password</label>
            <input
              type="password"
              className="form-control"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <div className="alert alert-danger">
                This field is required!
              </div>
            )}
          </div>

          <div className="form-group">
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading && (
                <span className="spinner-border spinner-border-sm"></span>
              )}
              <span> Login </span>
            </button>
          </div>

          {message && (
            <div className="form-group">
              <div className="alert alert-danger">{message}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;