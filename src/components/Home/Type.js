import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Turning coffee into code",
          "Welcome to my portfolio",
          "Developer by day, gamer by night",
          "Lets connect to build something amazing together",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
