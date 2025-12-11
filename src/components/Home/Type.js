import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "I fix front end bugs FAST",
          "Frontend developer specializing in modern web technologies",
          "Fix HTML, CSS, JavaScript, React, and Tailwind bugs quickly",
          "Send me your bug details, and I can start immediately",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
