import { useSingupMutation } from "@/features/services/login";
import { Lock, Mail, Upload, User } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [signup, { isLoading, isError, error }] = useSingupMutation();

  const [dataForm, setDataForm] = useState({
    name: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = `${dataForm.name} ${dataForm.lastName}`;

    // ✅ Create FormData
    const formData = new FormData();
    formData.append("name", fullName);
    formData.append("email", dataForm.email);
    formData.append("password", dataForm.password);

    // ✅ Append image ONLY if exists
    if (image) {
      formData.append("image", image);
    }

    const res = await signup(formData);

    if (res?.data) {
      navigate("/");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="md:w-96 w-80 flex flex-col items-center justify-center"
    >
      <h2 className="text-4xl text-gray-900 font-medium">Sign up</h2>
      <p className="text-sm text-gray-500/90 mt-3">
        Please sign up to continue
      </p>

      <div className="flex items-center gap-4 w-full my-5">
        <div className="w-full h-px bg-gray-300/90"></div>
        <p className="w-full text-nowrap text-sm text-gray-500/90 text-center">
          or sign up with email
        </p>
        <div className="w-full h-px bg-gray-300/90"></div>
      </div>

      {/* Image Upload */}
      <label
        htmlFor="image"
        className="flex cursor-pointer items-center justify-center bg-transparent w-18 h-18 border border-gray-300/60 rounded-full overflow-hidden"
      >
        {image ? (
          <img
            src={URL.createObjectURL(image)}
            alt="Preview"
            className="object-cover w-full h-full"
          />
        ) : (
          <Upload className="text-[#6B7280]" />
        )}
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="hidden"
        />
      </label>

      {/* Name Fields */}
      <div className="w-full flex gap-2 mt-6">
        <div className="flex items-center w-full border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <User className="text-[#6B7280]" />
          <input
            onChange={handleChange}
            name="name"
            type="text"
            placeholder="First Name"
            className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
            required
          />
        </div>

        <div className="flex items-center w-full border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <User className="text-[#6B7280]" />
          <input
            onChange={handleChange}
            name="lastName"
            type="text"
            placeholder="Last Name"
            className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
            required
          />
        </div>
      </div>

      {/* Email */}
      <div className="flex items-center w-full mt-6 border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
        <Mail className="text-[#6B7280]" />
        <input
          name="email"
          onChange={handleChange}
          type="email"
          placeholder="Email"
          className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
          required
        />
      </div>

      {/* Password */}
      <div className="flex items-center mt-6 w-full border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
        <Lock className="text-[#6B7280]" />
        <input
          name="password"
          onChange={handleChange}
          type="password"
          placeholder="Password"
          className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
          required
        />
      </div>

      <div className="w-full flex items-center justify-end mt-3 text-gray-500/80">
        <a className="text-sm underline" href="#">
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
      >
        {isLoading ? "Loading..." : "Sign up"}
      </button>

      {isError && <p className="text-red-500 mt-2">{error?.data?.message}</p>}

      <p className="text-gray-500/90 text-sm mt-4">
        Already have an account?{" "}
        <Link to="/" className="text-indigo-400 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

export default Signup;
