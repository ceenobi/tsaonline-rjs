import { NavLink, Link } from "react-router";

export default function Nav() {
  return (
    <div className="bg-slate-50 sticky top-0 w-full z-50">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="font-3xl font-bold uppercase">
          DemoProject
        </Link>
        <div className="flex gap-4">
          <NavLink to="/auth/register">Register</NavLink>
          <NavLink to="/auth/login">Login</NavLink>
        </div>
      </div>
    </div>
  );
}
