import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <div>
      <Image
        src="/hero.png"
        alt="hero"
        width={1200}
        height={1200}
        className="w-full h-[700px] object-cover"
      />
    </div>
  );
}

export default Hero;
