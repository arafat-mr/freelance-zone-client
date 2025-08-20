import React from 'react';
import { useLoaderData } from 'react-router';
import SingleTask from './SingleTask';
import { Helmet } from 'react-helmet-async';

const BrowseTask = () => {

    const data= useLoaderData()
   
    
     const sortedTasks = data.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    return (
        <div>
             <Helmet>
        <title>Freelance Zone - Browse Tasks</title>
      </Helmet>
           <h2 className='my-2 text-2xl font-semibold text-center'>Explore Public Tasks Posted By Other Users</h2>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-5 gap-5'>
            {
                sortedTasks.map(single=><SingleTask single={single}/>)
            }
           </div>
        </div>
    );
};

export default BrowseTask;