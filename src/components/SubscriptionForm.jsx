import React from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";

export default function () {
  const schema = yup.object({
    name: yup
      .string()
      .required("First Name cannot be empty")
      .min(2, "min length is 2"),
    surname: yup
      .string()
      .required("Last Name cannot be empty")
      .min(2, "min length is 2"),
    email: yup
      .string()
      .required("Looks like this is not an email")
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "invalid email format"),
    password: yup
      .string()
      .required("Password cannot be empty")
      .min(8, "min length is 8")
      .matches(/(?=.*[0-9])/, "must contains at least one number")
      .matches(/(?=.*[A-Z])/, "must contains at least one uppercase")
      .matches(/(?=.*[!@#$%^&*])/, "must contains at least one special char"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema), mode: "onTouched" });
  function submit(data) {
    console.log(data);
    reset();
  }

  return (
    <>
      <div
        className="w-80 lg:w-135  h-fit
    \ bg-white rounded-[10px] shadow-[0px_8px_0px_0px_rgba(0,0,0,0.15)] p-6 lg:p-10"
      >
        <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4.5">
          <div
            className={`w-72 lg:w-115 h-14 rounded-[5px] py-3.75 flex flex-col gap-4
  ${errors.name ? "border border-red-500" : "border border-neutral-200"}
`}
          >
            <div className="flex items-center ml-5 lg:ml-8 relative">
              <input
                className="outline-0 "
                type="text"
                placeholder="First Name"
                {...register("name")}
              />
              {errors.name && (
                <img
                  className="w-6 h-6 absolute top-0 right-5"
                  src="/images/info.svg"
                  alt="error"
                />
              )}
            </div>

            <div>
              {errors.name && (
                <p className="text-red-400 text-end text-xs font-medium">
                  {errors.name.message}
                </p>
              )}
            </div>
          </div>
          <div className={`w-72 lg:w-115 h-14 rounded-[5px] py-3.75 flex flex-col gap-4
  ${errors.surname ? "border border-red-500 mt-4" : "border border-neutral-200"}
`}
          >
            <div className="flex items-center lg:ml-8 relative">
              <input
                className="outline-0"
                type="text"
                placeholder="Last Name"
                {...register("surname")}
              />
              {errors.surname && (
                <img
                  className="w-6 h-6 absolute top-0 right-5"
                  src="/images/info.svg"
                  alt="error"
                />
              )}
            </div>

            <div>
              {errors.surname && (
                <p className="text-red-400 text-end text-xs font-medium">
                  {errors.surname.message}
                </p>
              )}
            </div>
          </div>
          <div
            className={`w-72 lg:w-115 h-14 rounded-[5px] py-3.75 flex flex-col gap-4
  ${errors.email ? "border border-red-500 mt-4" : "border border-neutral-200"}
`}
          >
            <div className="flex items-center lg:ml-8 relative">
              <input
                className="outline-0"
                type="text"
                placeholder="Email Address"
                {...register("email")}
              />
              {errors.email && (
                <img
                  className="w-6 h-6 absolute top-0 right-5"
                  src="/images/info.svg"
                  alt="error"
                />
              )}
            </div>

            <div>
              {errors.email && (
                <p className="text-red-400 text-end text-xs font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>
          <div
            className={`w-72 lg:w-115 h-14 rounded-[5px] py-3.75 flex flex-col gap-4
  ${errors.password ? "border border-red-500 mt-4" : "border border-neutral-200"}
`}
          >
            <div className="flex items-center lg:ml-8 relative">
              <input
                className="outline-0"
                type="text"
                placeholder="Password"
                {...register("password")}
              />
              {errors.password && (
                <img
                  className="w-6 h-6 absolute top-0 right-5"
                  src="/images/info.svg"
                  alt="error"
                />
              )}
            </div>

            <div>
              {errors.password && (
                <p className="text-red-400 text-end text-xs font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <button className="w-72 lg:w-115 h-14 bg-emerald-400 hover:bg-[#77E2B3] rounded-[5px] shadow-[inset_0px_-4px_0px_0px_rgba(0,0,0,0.09)] text-white text-base font-semibold font-['Poppins'] leading-6 tracking-wide mt-4 cursor-pointer">
            CLAIM YOUR FREE TRIAL
          </button>
        </form>
        <p className="text-slate-400 text-xs font-medium font-['Poppins'] leading-5 text-center mt-2">
          By clicking the button, you are agreeing to our{" "}
          <span className="text-slate-400 text-xs font-medium font-['Poppins'] leading-5">
            {" "}
          </span>
          <span className="text-red-400 text-xs font-bold font-['Poppins'] leading-5">
            Terms and Services
          </span>
        </p>
      </div>
    </>
  );
}
