import type { InputHTMLAttributes, ReactNode } from 'react';

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
}

export function TextInput({ label, icon, className = '', containerClassName = '', ...inputProps }: TextInputProps & { containerClassName?: string }) {
  return (
    <div className={`space-y-1 ${className}`}>
      {label && <label className="block text-lg text-[#232222] ml-2">{label}</label>}
      <div className={`flex items-center gap-2 rounded-[15px] border border-white/50 px-2 py-2 ${containerClassName}`}>
        {icon && <div className="flex-shrink-0">{icon}</div>}
        <input
          className="w-full bg-transparent border-none outline-none text-[#391713] text-xl placeholder:text-[#391713]/70"
          {...inputProps}
        />
      </div>
    </div>
  );
}
