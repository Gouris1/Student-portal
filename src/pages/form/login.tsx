import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setLoginData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-[#B8C5FF] to-[#DCEEFF] px-4">
      <div className="w-full max-w-[800px] overflow-hidden rounded-[15px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.18)] md:h-[410px]">
        <div className="flex h-full flex-col md:flex-row">
          <div className="flex min-h-[220px] w-full items-center justify-center bg-gradient-to-br from-[#59A5FF] via-[#3C82F6] to-[#3D3DDC] p-8 md:min-h-full md:w-1/2 md:rounded-r-[130px]">
            <p className="text-center text-4xl font-bold text-white md:text-5xl">
              Hello,
              <br />
              Welcome!
            </p>
          </div>
          <div className="flex w-full items-center justify-center px-8 py-8 md:w-1/2">
            <form
              onSubmit={handleSubmit}
              className="flex w-full max-w-[350px] flex-col gap-5"
            >
              <h2 className="text-center text-[40px] font-bold text-gray-800">
                Login
              </h2>
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={handleChange}
                  required
                  className="h-8 rounded-[7px] border border-blue-100 bg-[#EEF4FF] text-gray-700 placeholder:text-gray-400 focus:border-blue-500"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={handleChange}
                    required
                    className="h-8 rounded-[7px] border border-blue-100 bg-[#EEF4FF] pr-11 text-gray-700 placeholder:text-gray-400 focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-blue-600"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={21} />
                    ) : (
                      <Eye size={21} />
                    )}
                  </button>
                </div>
              </div>
              <Button
                type="submit"
                className="h-8 w-full rounded-[7px] bg-blue-600 text-base font-semibold text-white transition duration-300 hover:bg-blue-700 hover:shadow-md"
              >
                Login
              </Button>
              <p className="text-center text-base text-gray-500">
                New User?{" "}
                <Link
                  to="/signup"
                  className="font-semibold text-blue-600 transition hover:text-blue-800"
                >
                  Create Account
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;