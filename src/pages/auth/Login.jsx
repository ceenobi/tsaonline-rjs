import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { loginUser } from "../../api/auth";
import { Loader } from "lucide-react";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onFormSubmit = async (data) => {
    try {
      const res = await loginUser(data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="py-5 px-4 w-full max-w-[400px] mx-auto">
      <h1 className="text-3xl font-bold">Login your account</h1>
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
              <p role="alert" className="text-red-500">
                Username is required
              </p>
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
              <p role="alert" className="text-red-500">
                Password is required
              </p>
            )}
          </fieldset>
        </div>
        <button
          className="btn btn-accent w-full"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? <Loader className="animate-spin" /> : "Login"}
        </button>
        <div className="inline-flex gap-2">
          <p>Do not have an account?</p>{" "}
          <Link to="/auth/register" className="font-semibold">
            Register
          </Link>
        </div>
      </form>
    </div>
  );
}
