import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { formSchema, type FormValues } from "./types/form.schema";
import InputForm from "./components/InputForm";

export default function Form() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
    reset();
  };

  return (
    <form
      className="w-full flex flex-col gap-4 lg:gap-6 bg-white rounded-[10px] p-6 lg:p-10 shadow-[0_8px_0_rgba(0,0,0,0.1)]"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="form-group">
        <InputForm
          name="firstName"
          placeholder="First Name"
          register={register}
          type="text"
          error={errors.firstName}
        />
        <InputForm
          name="lastName"
          placeholder="Last Name"
          register={register}
          type="text"
          error={errors.lastName}
        />
        <InputForm
          name="email"
          placeholder="Email Address"
          register={register}
          type="email"
          error={errors.email}
        />
        <InputForm
          name="password"
          placeholder="Password"
          register={register}
          type="password"
          error={errors.password}
        />
      </div>
      <div className="flex flex-col gap-4.25 lg:gap-5">
        <button className="relative outline-none bg-custom-green400 hover:opacity-60 h-13 rounded-md shadow-[0_4px_0_hsl(var(--color-custom-green)/0.8)] cursor-pointer transition">
          <span className="w-full text-white font-medium text-[17px] absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-2/3">
            CLAIM YOUR FREE TRIAL
          </span>
        </button>
        <p className="text-[11px] lg:text-[12px] text-center text-custom-gray900/40 leading-5 transition">
          By clicking the button you are agreeing to our
          <span className="text-custom-red400 font-bold ml-1">
            Terms and Services
          </span>
        </p>
      </div>
    </form>
  );
}
