import { cn } from "@/lib/utils";
import React from "react";

export default function ToggleButton({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={() => setOpen((prev) => !prev)}
      className={cn(
        "fixed right-4 top-4 m-4 z-50 w-14 h-14 rounded-full cursor-pointer",
        "transition-all duration-300",
        "bg-primary-background border",
        open
          ? "border-blue-joust/50 shadow-blue-glow"
          : "border-border hover:border-blue-joust/40 hover:shadow-blue-glow"
      )}
    >
      <div className="relative flex items-center justify-center">
        <div className="flex flex-col gap-y-[5px] w-[22px] transform transition-all duration-300 origin-center overflow-hidden">
          <div
            className={cn(
              "bg-white h-[1.5px] w-[22px] transform transition-all duration-300 origin-left",
              { "translate-x-10": open }
            )}
          />
          <div
            className={cn(
              "bg-white h-[1.5px] w-[22px] rounded transform transition-all duration-300 delay-75",
              { "translate-x-10": open }
            )}
          />
          <div
            className={cn(
              "bg-blue-joust h-[1.5px] w-[14px] transform transition-all duration-300 origin-left delay-150",
              { "translate-x-10": open }
            )}
          />
          <div
            className={cn(
              "absolute items-center justify-between transform transition-all duration-500 top-[7px] -translate-x-10 flex w-0",
              { "translate-x-0 w-[22px]": open }
            )}
          >
            <div
              className={cn(
                "absolute bg-white h-[1.5px] w-[22px] transform transition-all duration-500 rotate-0 delay-300",
                { "rotate-45": open }
              )}
            />
            <div
              className={cn(
                "absolute bg-white h-[1.5px] w-[22px] transform transition-all duration-500 -rotate-0 delay-300",
                { "-rotate-45": open }
              )}
            />
          </div>
        </div>
      </div>
    </button>
  );
}
