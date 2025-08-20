import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { MdEventAvailable } from "react-icons/md";
import { MdEmojiEvents } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoPeopleSharp } from "react-icons/io5";

const Counter = () => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.4,
  });

  return (
    <div >
      <h3 className="text-center text-pink-500 text-xl md:text-2xl font-semibold mt-10">Our Achivements</h3>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-5 w-11/12 mx-auto">
      <div
        ref={ref}
        data-aos="fade-up"
        className=" rounded-lg shadow overflow-auto bg-gradient-to-b from-violet-100 to-pink-200 flex flex-col justify-center items-center p-5"
      >
        <div className="text-pink-500"> 
          <MdEmojiEvents size={50} />
        </div>
        <div className="text-xl font-bold text-pink-700 ml-2 mt-1">{inView && <CountUp delay={0.5} duration={3} end={"100"} />}k+</div>

        <div className="p-4">
          <h3 className="font-semibold text-lg  text-pink-700 text-center">
            
            Tasks Resolved Across The World
          </h3>
        </div>
      </div>
      <div
        ref={ref}
        data-aos="fade-up"
        className=" rounded-lg shadow overflow-hidden bg-gradient-to-b from-violet-100 to-pink-200 flex flex-col justify-center items-center p-5"
      >
        <div className="text-pink-500"> 
          <FaUser size={40} />
        </div>
        <div className="text-xl font-bold text-pink-700 ml-2 mt-2">{inView && <CountUp delay={0.5} duration={3} end={"50"} />}k+</div>

        <div className="p-4">
          <h3 className="font-semibold text-lg  text-pink-700 text-center">
            
Registered Users   Across The World       </h3>
        </div>
      </div>
      <div
        ref={ref}
        data-aos="fade-up"
        className=" rounded-lg shadow overflow-hidden bg-gradient-to-b from-violet-100 to-pink-200 flex flex-col justify-center items-center p-5"
      >
        <div className="text-pink-500"> 
          <FaLocationDot size={40} />
        </div>
        <div className="text-xl font-bold text-pink-700 ml-2 mt-1">{inView && <CountUp delay={0.5} duration={3} end={"100"} />}+</div>

        <div className="p-4">
          <h3 className="font-semibold text-lg  text-pink-700 text-center">
            
           Nations are using Across the Country
          </h3>
        </div>
      </div>
      <div
        ref={ref}
        data-aos="fade-up"
        className=" rounded-lg shadow overflow-hidden bg-gradient-to-b from-violet-100 to-pink-200 flex flex-col justify-center items-center p-5"
      >
        <div className="text-pink-500"> 
          <IoPeopleSharp size={40} />
        </div>
        <div className="text-xl font-bold text-pink-700 ml-2 mt-1">{inView && <CountUp delay={0.5}
         duration={3} end={"1000"} />}k+</div>

        <div className="p-4">
          <h3 className="font-semibold text-lg  text-pink-700 text-center">
            
           Total site visitor Count 
          </h3>
        </div>
      </div>
    </div>
    </div>
  
  );
};

export default Counter;
