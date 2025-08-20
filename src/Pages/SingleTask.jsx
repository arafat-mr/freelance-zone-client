import Aos from 'aos';
import React, { useEffect } from 'react';
import 'aos/dist/aos.css';
import { FaTasks } from "react-icons/fa";
import { VscSearchFuzzy } from "react-icons/vsc";
import { BiSolidCategory } from "react-icons/bi";
import { TfiTimer } from "react-icons/tfi"
import { BsCurrencyDollar } from "react-icons/bs";
import { FaUserTie } from "react-icons/fa6";
import { Link } from 'react-router';

const SingleTask = ({single}) => {
 
    const categoryImages = {
  'Web Development': 'https://i.ibb.co/0RQVdJgP/pexels-photo-276452.jpg',
  'Graphic Design': 'https://i.ibb.co/HfrFrVhn/pexels-photo-1779487.webp',
  'Digital Marketing': 'https://i.ibb.co/nsbSfVrc/pexels-photo-270637.webp',
  'Default': 'https://i.ibb.co/mF6GB7pS/pexels-photo-577585.webp',
  'Data Analysis': 'https://i.ibb.co/hRsFxYXV/pexels-photo-6801648.webp',
  'UI/UX Design': 'https://i.ibb.co/sLjJWsC/pexels-photo-326501.webp',
};

const getImageForCategory = (category) => {
    return categoryImages[category] || categoryImages['Default'];
  };

     useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);
    return (
//       
<div data-aos="fade-up" className=" card bg-base-100 w-full md:w-96 shadow-sm bg-gradient-to-b from-violet-400 to-pink-600  text-white">
  <figure>
    <img
src={getImageForCategory(single.category)}
      alt="Shoes" 
      className='w-full h-52'/>
  </figure>
  <div className="card-body">
   <h2 className="card-title text-lg">{single.title}</h2>

   <p className='flex justify-start items-center gap-2'> <span className='mt-1 font-bold text-white'><VscSearchFuzzy size={25} /></span> <span>{single.description}</span></p>
   <div className="">
      
    </div>
    <div className='flex gap-2 justify-between'>
        <p className='flex justify-start items-center  gap-1'><span><BiSolidCategory/></span> <span>{single.category}</span></p>
        <p className='flex justify-start items-center gap-1 '> <span className='hidden md:inline'>Deadline: </span>  <span><TfiTimer/></span> <span>{single.deadline}</span></p>

   </div>
   {/* <div className='flex justify-between '>
        <p className='flex justify-start items-center'><span className='hidden md:inline'>Budget :</span> <span><BsCurrencyDollar size={15}/></span><span>{single.budget}</span></p>    
            <p className='flex  justify-center items-center gap-2'><span className='hidden md:inline'>Task posted by :</span> <span><FaUserTie/></span> <span>{single.username}</span></p>
    </div> */}
    <div><Link to={`/tasks/${single._id}`} className='btn mybtn w-full'> See Details</Link></div>
  </div>
</div>
    );
};

export default SingleTask;