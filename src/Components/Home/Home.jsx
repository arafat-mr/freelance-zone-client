import React from "react";
import { Helmet } from "react-helmet-async";
import Slider from "../../Swiper/Slider";
import { useLoaderData } from "react-router";
import SingleTask from "../../Pages/SingleTask";
import Counter from "../../Pages/Counter";
import { FaStar } from "react-icons/fa";


const Home = () => {
 const tasks= useLoaderData()

 const sortedTasks = tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  
  return (
    <div >
      <Helmet >
        <title>Freelance Zone - Home</title>
      </Helmet>
      
      <Slider/>
        <div>
          <h2 className=" my-5 text-center text-2xl font-semibold bg-gradient-to-r from-pink-500 to-violet-800 bg-clip-text text-transparent mb-9">Explore Freelance Tasks Posted by Others</h2>
          <div className="p-3 lg:p-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 -mt-10 ">
{
            sortedTasks.map(single=><SingleTask key={single._id} single={single} />)
          }
          </div>
            <div className="review  lg:-mt-8">
          <h3 className=" text-lg md:text-3xl bg-gradient-to-r  from-pink-600 to-violet-600 bg-clip-text text-transparent text-center  mb-5 font-semibold">
            Peoples Thought About Our Events
          </h3>
          <div className="w-11/12 mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
            <div
              data-aos="flip-down"
              className="card   bg-secondary  shadow-sm flex justify-center items-center"
            >
              <div className="card-body ">
                <div className="w-full flex justify-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden ">
                    <img
                      src="https://i.ibb.co/xtkKZpJ3/images-q-tbn-ANd9-Gc-SD-MILXn5-t-MGu-L53z-C9yiswl3-Wt-Rw-E-ko-Q-s.jpg"
                      className="rounded-full"
                      alt=""
                    />
                  </div>
                </div>

                <p className="text-white text-center font-medium">
                Freelance Zone is where freedom meets focus—making it effortless to connect, collaborate, and create in the freelance world.
                </p>
                <p className="text-white text-center font-bold">
                  {" "}
                  -Jhankar Mahbub
                </p>
                <p className="text-white -mt-3 text-center font-bold">
                  CEO-Programming Hero
                </p>
                <div className=" w-full ">
                  <p className="text-yellow-300 flex text-lg gap-2 justify-center items-center">
                    <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                  </p>
                </div>
              </div>
            </div>
            <div
              data-aos="flip-right"
              className="card  bg-secondary  shadow-sm flex justify-center items-center"
            >
              <div className="card-body ">
                <div className="w-full flex justify-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden object-cover object-center ">
                    <img
                      src="https://i.ibb.co/Y7NTzRkD/Whats-App-Image-2025-05-23-at-06-06-15-8c36778c.jpg"
                      className="rounded-full"
                      alt=""
                    />
                  </div>
                </div>

                <p className="text-white text-center font-medium">
                 Freelance Zone excels at guiding freelancers to the right tasks—offering personalized recommendations, instant notifications, and a user-friendly interface .
                </p>
                <p className="text-white text-center font-bold"> - Shafayat Mohammad</p>
                <p className="text-white -mt-3 text-center font-bold">
                  CEO-Arabian Digital IT Solutions
                </p>
                <div className=" w-full ">
                  <p className="text-yellow-300 flex text-lg gap-2 justify-center items-center">
                    <FaStar /> <FaStar /> <FaStar />{" "}
                    <span className="text-lg text-white">
                      <FaStar />
                    </span>{" "}
                    <span className="text-lg text-white">
                      {" "}
                      <FaStar />
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div
              data-aos="flip-left"
              className="card  bg-secondary  shadow-sm flex justify-center items-center"
            >
              <div className="card-body ">
                <div className="w-full flex justify-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden object-center object-cover ">
                    <img
                      src="https://i.ibb.co/rfXqWJRP/mypic2.jpg"
                      className="rounded-full"
                      alt=""
                    />
                  </div>
                </div>

                <p className="text-white text-center font-medium">
                  Freelance Zone redefines the freelance zone with tailored gigs, live notifications, and a seamless interface—helping you turn skills into steady work.


                </p>
                <p className="text-white text-center font-bold">
                  {" "}
                  -Shifat Mahmud
                </p>
                <p className="text-white -mt-3 text-center font-bold">
                  Front End Developer-WeCode
                </p>
                <div className=" w-full ">
                  <p className="text-yellow-300 flex text-lg gap-2 justify-center items-center">
                    <FaStar /> <FaStar /> <FaStar />{" "}
                    <span className="text-lg text-white">
                      <FaStar />
                    </span>{" "}
                    <span className="text-lg text-white">
                      {" "}
                      <FaStar />
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div
              data-aos="flip-up"
              className="card  bg-secondary  shadow-sm flex justify-center items-center"
            >
              <div className="card-body ">
                <div className="w-full flex justify-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden ">
                    <img
                      src="https://i.ibb.co/235nzTL5/Whats-App-Image-2025-05-23-at-05-52-23-2fefe4f3.jpg"
                      className="rounded-full"
                      alt=""
                    />
                  </div>
                </div>

                <p className="text-white text-center font-medium">
                 Freelance Zone seamlessly connects you with freelance opportunities that fit your skills—offering smart recommendations, instant alerts, and a smooth path to success
                </p>
                <p className="text-white text-center font-bold">
                  {" "}
                  -Mohammad Naeem
                </p>
                <p className="text-white -mt-3 text-center font-bold">
                  Senior Instructor- ZSprink 
                </p>
                <div className=" w-full ">
                  <p className="text-yellow-300 flex text-lg gap-2 justify-center items-center">
                    <FaStar /> <FaStar /> <FaStar /> <FaStar />{" "}
                    <span className="text-lg text-white">
                      {" "}
                      <FaStar />
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
          <Counter/>
          
        </div>

      </div>
  );
};

export default Home;
