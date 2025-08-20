import React, { use, useEffect, useState } from 'react';
import { BsCurrencyDollar } from 'react-icons/bs';
import { FaUserTie } from 'react-icons/fa';
import { TfiTimer } from 'react-icons/tfi';
import { useLoaderData, useParams } from 'react-router';
import { AuthContext } from '../Context/AuthProvider';
import { Helmet } from 'react-helmet-async';

const SingleTaskDetails = () => {
    const {bidCounts}= use(AuthContext)
   
    
    const data=useLoaderData()
    
    const {id}=useParams()
    const taskBidCount = bidCounts[id] || 0;
    const [task,setTask]=useState({})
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
    
    useEffect(()=>{
 const taskDetails= data.find(singleData=>singleData._id == id)
 setTask(taskDetails)
    },[data,id])
    return (
        
        <div className="hero  bg-base-200 min-h-screen relative">
           <Helmet>
                  <title>Freelance Zone - Tasks Details</title>
                </Helmet>
                <h3 className=' absolute top-20 md:absolute md:top-40 lg:top-16 md:text-2xl  font-semibold '>You bid for {taskBidCount} opportunities</h3>
  <div className="hero-content flex-col lg:flex-row">
    <img
      src={getImageForCategory(task.category)}
      className="w-full md:max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className=" text-lg md:text-4xl font-bold">{task.title}</h1>
      <p className="py-6">
       {task.description}
      </p>
      <p>Category: {task.category}</p>
      <p className='flex justify-start items-center gap-1 '> <span className='hidden md:inline'>Deadline: </span>  <span><TfiTimer/></span> <span>{task.deadline}</span></p>
       <p className='flex justify-start items-center'><span className='hidden md:inline'>Budget :</span> <span><BsCurrencyDollar size={15}/></span><span>{task.budget}</span></p>
        <p className='flex justify-start items-center gap-2'><span className='hidden md:inline'>Task posted by :</span> <span><FaUserTie/></span> <span>{task.username}</span></p>
         <p className='flex  justify-start items-center gap-2'><span className='hidden md:inline'>Author Email :</span> <span></span> <span>{task.email}</span></p>
      
    </div>
  </div>
</div>
    
        
    );
};

export default SingleTaskDetails;