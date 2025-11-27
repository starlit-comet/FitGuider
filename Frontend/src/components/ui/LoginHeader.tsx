import React from "react";
import PropTypes from "prop-types";

interface Props {
  property1?: "default";
  className?: string;
} 

export const Group = ({ property1, className }: Props) => {
  return (
    <div
      className={`relative top-5 left-5 w-[248px] h-[70px] flex ${className}`}
    >
      <div className="flex items-center justify-center flex-1 w-[248px] bg-[linear-gradient(278deg,rgba(10,77,104,1)_0%,rgba(20,153,206,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'League_Spartan-SemiBold',Helvetica] font-semibold text-transparent text-8xl text-center tracking-[0] leading-[normal] whitespace-nowrap">
        Login
      </div>
    </div>
  );
};

Group.propTypes = {
  property1: PropTypes.oneOf(["default"]),
};
