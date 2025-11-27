import type { ReactNode } from 'react';

interface AuthLayoutProps {
  title: string;
  children: ReactNode;
  sideImageUrl?: string;
}

export function AuthLayout({ title, children, sideImageUrl }: AuthLayoutProps) {
  const imageSrc =
    sideImageUrl ??
    'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=1200';

  return (
    <div className="min-h-screen w-full bg-white flex flex-col lg:flex-row">
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 lg:px-16 py-10">
        <div className="w-full max-w-md space-y-8">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-wide text-sky-700">{title}</h1>
          </div>
          {children}
        </div>
      </div>

      <div className="hidden lg:block lg:w-1/2">
        <img
          src={imageSrc}
          alt="Workout"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
