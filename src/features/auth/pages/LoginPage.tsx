import { useState } from "react";
import { useFormik } from "formik";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { constants } from "@/shared/constants/constants";
import { loginSchema } from "@/features/auth/schemas/loginSchema";
import logo from "@assets/logo_principal.png";

export const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      correo: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: () => {
      navigate("/seleccionados");
    },
  });

  const isFormValid = formik.isValid && formik.dirty;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center font-family-sans">
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white px-8 py-16 rounded-lg shadow-lg w-105 flex flex-col gap-7"
      >
        {logo ? (
          <img src={logo} alt="Logo Pokemon" className="mx-auto w-48 h-48" />
        ) : (
          <h1 className="text-3xl font-bold mb-4 flex justify-center uppercase text-gray-700">
            {constants.login.login_title}
          </h1>
        )}
        <div className="flex gap-8 flex-col">
          <div className="flex flex-col">
            <label
              htmlFor="correo"
              className="text-xs text-gray-700 block mb-1 font-medium capitalize px-1"
            >
              {constants.login.login_user}:
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              placeholder={constants.login.login_user_placeholder}
              className="w-full p-3 border border-gray-300 rounded-lg text-sm"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.correo}
            />
            {formik.touched.correo && formik.errors.correo && (
              <span className="text-red-500 text-xs mt-1 px-1">
                {formik.errors.correo}
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-xs text-gray-700 block mb-1 font-medium capitalize px-1"
            >
              {constants.login.login_password}:
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder={constants.login.login_password_placeholder}
                className="w-full p-3 border border-gray-300 rounded-lg text-sm pr-10"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <span className="text-red-500 text-xs mt-1 px-1">
                {formik.errors.password}
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full text-white font-medium uppercase py-2 px-4 rounded-lg transition-colors duration-200 cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed bg-gray-800 hover:bg-gray-600"
          >
            {constants.login.login_button}
          </button>
          <p className="text-center text-[12px] text-gray-800">
            {constants.login.login_register_text}{" "}
            <Link
              to="/register"
              className="text-white-600 hover:underline uppercase font-bold"
            >
              {constants.login.login_register_link}
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};
