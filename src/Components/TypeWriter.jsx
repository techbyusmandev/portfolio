import { Typewriter } from "react-simple-typewriter";

function Hero() {
  return (
    <h2>
      I build{" "}
      <span>
        <Typewriter
          words={["React Applications", "Modern Websites", "Web Experiences"]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1500}
        />
      </span>
    </h2>
  );
}

export default Hero;
