import { cn } from "@/lib/utils";
import * as React from "react";

const Input = React.forwardRef((props, ref) => {
  const { className, type, ...rest } = props;

  return (
    <input
      type={type}
      className={cn(
        "flex h-full w-full rounded-md border border-neutral-200 bg-white px-3 py-4 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-neutral-950  focus-visible:outline-none  focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:ring-offset-neutral-950 dark:file:text-neutral-50 dark:placeholder:text-neutral-400 dark:focus-visible:ring-neutral-300 placeholder:text-[#A1A1A1] font-dm-sans text-sm font-medium leading-4",
        className
      )}
      ref={ref}
      {...rest}
    />
  );
});
Input.displayName = "Input";

export { Input };
