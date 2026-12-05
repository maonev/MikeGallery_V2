import { Outlet } from "react-router";

export const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="py-30 lg:py-40">
        <Outlet />
      </main>
    </div>
  );
};
