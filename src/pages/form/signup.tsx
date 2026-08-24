import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: "",
    semester: "",
    rollNumber: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()
    navigate("/login");
  };

  const fields = [
    { label: "Full Name", name: "fullName", type: "text", placeholder: "Enter full name", },
    { label: "Email Address", name: "email", type: "email", placeholder: "Enter your email",},
    { label: "Phone Number", name: "phone", type: "text", placeholder: "Enter phone number", },
    { label: "Program", name: "program", type: "text", placeholder: "Select program",},
    { label: "Semester", name: "semester", type: "text", placeholder: "e.g. 6th Semester", },
    { label: "Roll Number", name: "rollNumber", type: "text", placeholder: "Enter roll number",},
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-[#B8C5FF] to-[#DCEEFF] p-3">
      <div className="w-500 max-w-4xl rounded-[20px] bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="mb-1 text-xs font-medium text-blue-600 transition hover:text-blue-800 hover:underline"
        >
          ← Back to Login
        </button>
        <h2 className="mt-1 text-3xl font-bold text-gray-800">
          Create Account
        </h2>
        <p className="mb-4 mt-1 text-sm text-gray-500">
          Add your details to set up your academic profile.
        </p>
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-gray-200 bg-[#F8FAFF] p-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#59A5FF] to-[#3D3DDC] text-xl text-white">
            👤
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">
              Profile Photo
            </p>
            <p className="mt-0.5 text-xs text-gray-500">
              Choose a clear JPG or PNG image for your profile.
            </p>
            <Button
              type="button"
              className="mt-2 h-8 rounded-lg bg-blue-600 px-3 text-xs text-white hover:bg-blue-700"
            >
              Add Photo
            </Button>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-3"
        >
          {fields.map((field) => (
            <div key={field.name}>
              <Label
                htmlFor={field.name}
                className="mb-1 block text-xs font-medium text-gray-700"
              >
                {field.label}
              </Label>

              <Input
                id={field.name}
                type={field.type}
                name={field.name}
                value={
                  formData[
                    field.name as keyof typeof formData
                  ]
                }
                onChange={handleChange}
                placeholder={field.placeholder}
                required
                className="h-7 rounded-[8px] border border-blue-100 bg-[#EEF4FF] px-3 text-sm text-gray-700 placeholder:text-xs placeholder:text-gray-400 focus:border-blue-500"
              />
            </div>
          ))}
          <div>
            <Label
              htmlFor="password"
              className="mb-1 block text-xs font-medium text-gray-700"
            >
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
                className="h-7 rounded-[8px] border border-blue-100 bg-[#EEF4FF] pr-10 text-sm text-gray-700 placeholder:text-xs placeholder:text-gray-400 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-blue-600"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>
          <div>
            <Label
              htmlFor="confirmPassword"
              className="mb-1 block text-xs font-medium text-gray-700"
            >
              Confirm Password
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat your password"
                required
                className="h-7 rounded-[8px] border border-blue-100 bg-[#EEF4FF] pr-10 text-sm text-gray-700 placeholder:text-xs placeholder:text-gray-400 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-blue-600"
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>
          <div className="col-span-1 mt-1 flex justify-end md:col-span-3">
            <Button
              type="submit"
              className="h-7 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700 hover:shadow-md"
            >
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Signup;