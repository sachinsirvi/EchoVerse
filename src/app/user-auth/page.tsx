import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const Page = () => {
  return (
    <div className="lg:flex h-screen w-screen bg-gradient-to-r from-purple-950  to-pink-800">
      <div className="hidden relative lg:block lg:w-1/2 h-full">
        <Image
          src="/Meeting.jpeg"
          alt="Meeting Image"
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 h-full gap-4">
        <h1 className="lg:text-4xl text-2xl text-white font-bold">Welcome To EchoVerse</h1>
        <p className="text-gray-200">Where Every Voice Echoes Smarter</p>
        <Button className="bg-neutral-800 hover:bg-pink-700 cursor-pointer ">
          Login with Google
        </Button>
        <Button className="bg-neutral-800 hover:bg-pink-700 cursor-pointer ">
          Login with Github
        </Button>
      </div>
    </div>
  );
};

export default Page;
