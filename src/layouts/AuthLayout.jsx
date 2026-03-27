import { Link, Outlet } from "react-router";
import { Store } from "lucide-react";

export default function AuthLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-screen justify-center items-center">
      <div className="bg-slate-50 min-h-full text-center flex flex-col items-center justify-center">
        <Link to="/" className="font-bold text-xl">
          <Store size={40} className="text-green-400"/>
        </Link>
        <h1 className="text-4xl font-bold">Demo Project</h1>
      </div>
      <div className="w-full max-w-[400px] mx-auto p-4">
        <Outlet />
      </div>
    </div>
  );
}
