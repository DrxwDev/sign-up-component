import type { InputProps } from "../types/input.props";

export default function InputForm({
  name,
  placeholder,
  register,
  type,
  error,
}: InputProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative flex items-center">
        <input
          {...register(name)}
          className={`w-full rounded py-4.5 lg:py-4.5 px-5 lg:px-8 outline outline-custom-gray900/20 text-sm text-custom-gray900/80 placeholder:text-custom-gray900/60 focus:outline-custom-purple700 font-bold ${error && "outline-2 outline-custom-red400 placeholder:text-custom-red400 focus:outline-custom-red400"} transition`}
          type={type}
          placeholder={placeholder}
        />
        {error && (
          <img
            className="absolute left-11/12"
            src="/images/icon-error.svg"
            alt="Error icon"
          />
        )}
      </div>
      {error && (
        <p className="italic text-end text-xs text-custom-red400 leading-0 transition">
          {error.message}
        </p>
      )}
    </div>
  );
}
