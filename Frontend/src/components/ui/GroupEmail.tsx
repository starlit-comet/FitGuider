import React from "react";

interface Props {
  className?: string;
  rectangleClassName?: string;
}

export const GroupEmail = ({
  className,
  rectangleClassName,
}: Props)=> {
  return (
    <div
      className={`relative top-[301px] left-[121px] w-[484px] h-[69px] ${className}`}
    >
      <div
        className={`absolute w-full h-[81.16%] top-[34.78%] left-0 bg-[#63b3d3] rounded-[15px] border border-solid border-[#63b3d3] ${rectangleClassName}`}
      />

      <div className="absolute w-[81.20%] h-[26.09%] top-[62.32%] left-[9.69%] flex items-center justify-center [font-family:'League_Spartan-Regular',Helvetica] font-normal text-font text-xl tracking-[0] leading-[normal]">
        +123 567 89000
      </div>

      <div className="absolute w-[58.52%] h-[24.64%] top-0 left-0 flex items-center justify-center font-subtitulo font-[number:var(--subtitulo-font-weight)] text-color-4 text-[length:var(--subtitulo-font-size)] tracking-[var(--subtitulo-letter-spacing)] leading-[var(--subtitulo-line-height)] [font-style:var(--subtitulo-font-style)]">
        Email or Mobile Number
      </div>
    </div>
  );
};
