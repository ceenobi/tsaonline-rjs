import React from "react";
import { Link } from "react-router";
import { useForm } from "react-hook-form";

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onFormSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="py-5 px-4 w-full max-w-[400px] mx-auto">
      <h1 className="text-3xl font-bold">Register your account</h1>
      <form className="w-full space-y-4" onSubmit={handleSubmit(onFormSubmit)}>
        <div>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Username</legend>
            <input
              type="text"
              className="input w-full"
              placeholder="Enter your username"
              {...register("username", { required: true, maxLength: 20 })}
            />
            {errors.username?.type === "required" && (
              <p role="alert" className="text-red-500">Username is required</p>
            )}
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>
            <input
              type="email"
              className="input w-full"
              placeholder="Enter your email"
              {...register("email", { required: true, maxLength: 20 })}
            />
            {errors.email?.type === "required" && (
              <p role="alert" className="text-red-500">Email is required</p>
            )}
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input
              type="password"
              className="input w-full"
              placeholder="Enter your password"
              {...register("password", { required: true, maxLength: 20 })}
            />
            {errors.password?.type === "required" && (
              <p role="alert" className="text-red-500">Password is required</p>
            )}
          </fieldset>
        </div>
        <button className="btn btn-accent w-full" type="submit">
          Register
        </button>
        <div className="inline-flex gap-2">
          <p>Already have an account?</p>{" "}
          <Link to="/auth/login" className="font-semibold">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
}
