import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
      <h1 className="text-4xl sm:text-6xl lg:text-6xl text-center tracking-wide">
       Kathik Solution Computer Hardware 
        <span className="bg-gradient-to-r from-blue-900 to-red-800 text-transparent bg-clip-text">
          {" "}
          & Enterprise IT
        </span>
      </h1>
      <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl">
        Karthik Solutions is a trusted computer hardware service provider dedicated to delivering reliable,
        affordable, and high-quality IT hardware solutions to individuals, small businesses, and large enterprises. 
        With a team of skilled technicians and industry experts, we specialize in diagnosing, repairing, installing, 
        and maintaining a wide range of computer hardware systems.
      </p>
      <div className="flex justify-center my-10">
        <a
          href="#"
          className="bg-gradient-to-r from-blue-900 to-purple-200 py-3 px-4 mx-3 rounded-md"
        >
         Get a Quote
        </a>
        <a href="#" className="py-3 px-4 mx-3 rounded-md border">
         Our Services
        </a>
      </div>
      <div className="flex flex-wrap mt-10 justify-center gap-4">
        <video
          autoPlay
          loop
          muted
          className="rounded-lg max-w-full h-[260px] sm:h-[320px] lg:h-[380px] object-contain border border-blue-900 shadow-sm shadow-purple-400 bg-black"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video
          autoPlay
          loop
          muted
          className="rounded-lg max-w-full h-[260px] sm:h-[320px] lg:h-[380px] object-contain border border-blue-900 shadow-sm shadow-purple-400 bg-black"
        >
          <source src={video2} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
