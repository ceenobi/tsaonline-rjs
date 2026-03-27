import { Outlet } from "react-router";
import Nav from "../components/Nav";

export default function RootLayout() {
  return (
    <>
      <Nav />
      {/* the outlet renders the child routes attached to a parent layout */}
      <Outlet />
    </>
  );
}
