import React, { useState } from "react";
import { TextInput } from "../components/ui/TextInput";
import { PrimaryButton } from "../components/ui/PrimaryButton";
import { SocialButton } from "../components/ui/SocialButton";

const UserLoginPage = () => {
  const [emailOrPhone, setEmailOrPhone] = useState("+123 567 89000");
  const [password, setPassword] = useState("");
  const [facebookLogin, setFacebookLogin] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Pressed!");
  };

  return (
    <div className="flex min-h-screen bg-white w-full">
      {/* Left Column - Login Form */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-8 lg:p-16 bg-[#F8F9FA]">
        <div className="w-full max-w-md flex flex-col items-start">
          {/* Header */}
          <div className="mb-10 self-center lg:self-start">
            <h1 className="text-[#0A4D68] text-6xl lg:text-8xl font-bold font-['League_Spartan']">
              Login
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="w-full flex flex-col items-start">
            {/* Email/Phone Input */}
            <TextInput
              label="Email or Mobile Number"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="w-full mb-8"
              containerClassName="bg-[#63B3D3] border-[#63B3D3]"
              icon={
                <img
                  src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yNRwuQyXLa/o5fdozxl_expires_30_days.png"
                  className="w-8 h-8 lg:w-10 lg:h-10 object-fill"
                  alt="user icon"
                />
              }
            />

            {/* Password Input */}
            <TextInput
              label="Enter your password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-2"
              containerClassName="bg-[#0587BB9C] border-white"
              icon={
                <img
                  src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yNRwuQyXLa/cfyr7nb0_expires_30_days.png"
                  className="w-8 h-8 lg:w-10 lg:h-10 object-fill"
                  alt="lock icon"
                />
              }
            />

            {/* Forgot Password Link */}
            <button
              type="button"
              className="text-[#232222] text-base lg:text-lg mb-8 ml-auto hover:underline"
            >
              Forgot Password ?
            </button>

            {/* Login Button */}
            <PrimaryButton
              type="submit"
              className="w-full py-4 mb-8 rounded-[30px] border-0 bg-gradient-to-b from-[#0A4D68] to-[#1398CE]"
            >
              <span className="text-white text-xl lg:text-2xl font-bold font-['League_Spartan']">
                Login
              </span>
            </PrimaryButton>

            {/* Social Login Buttons */}
            <div className="flex flex-col sm:flex-row items-center w-full mb-8 gap-4">
              <SocialButton
                className="w-full sm:flex-1 py-2 pl-2 gap-2 rounded-[10px] border border-solid border-[#0A4D68] bg-white hover:bg-gray-50 justify-center sm:justify-start"
                icon={
                  <img
                    src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yNRwuQyXLa/82hrxee2_expires_30_days.png"
                    className="w-[30px] h-[30px] object-fill"
                    alt="google"
                  />
                }
              >
                <span className="text-[#0A4D68] text-xs font-['Poppins']">
                  Login with <span className="font-bold">google</span>
                </span>
              </SocialButton>

              <div className="flex items-center w-full sm:flex-1 px-2.5 py-1 rounded-[10px] border border-solid border-[#0A4D68] bg-white">
                <img
                  src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yNRwuQyXLa/chpzxaqx_expires_30_days.png"
                  className="w-[30px] h-[30px] mr-[7px] rounded-[10px] object-fill"
                  alt="facebook"
                />
                <input
                  placeholder="Login with Facebook"
                  value={facebookLogin}
                  onChange={(e) => setFacebookLogin(e.target.value)}
                  className="flex-1 text-[#0A4D68] bg-transparent text-xs py-2 mr-1 border-0 outline-none placeholder:text-[#0A4D68]"
                />
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="text-[#292731] text-base w-full text-center font-['Poppins']">
              Don't have an account?{" "}
              <button className="text-[#0A4D68] underline font-bold hover:opacity-80">
                Sign Up
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Column - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/yNRwuQyXLa/jgaj90o5_expires_30_days.png"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Fitness background"
        />
      </div>
    </div>
  );
};

export default UserLoginPage;