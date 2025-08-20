import { Link, useLoaderData } from "react-router";
import MyPostedSingle from "./MyPostedSingle";
import Aos from "aos";
import { use, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthProvider";
import { Helmet } from "react-helmet-async";
const MyPostedTasksTable = () => {
 const { user } = use(AuthContext);
 const data =useLoaderData()
 const [tasks,setTasks]=useState(data)
 
    const filteredData=tasks.filter(single=>single.email === `${user && user.email}`)
  
    
    useEffect(() => {
        Aos.init({ duration: 1000 });
      }, []);
  return (

<div data-aos="fade-up" className="overflow-x-auto p-3 md:p-20 w-full md:w-9/10 mx-auto">
  <Helmet>
    <title>Freelance Zone - My Posted Tasks</title>
  </Helmet>

  <table className="min-w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
    {user && user.email ? (
      <thead data-aos="fade-up">
        <tr className="bg-gray-100 dark:bg-gray-700 text-left text-gray-800 dark:text-gray-200">
          <th className="px-4 py-3">Task</th>
          <th className="hidden md:table-cell px-4 md:py-3">Deadline</th>
          <th className="hidden md:table-cell px-4 py-3">Budget</th>
          <th className="md:px-1 px-2 py-3">Update</th>
          <th className="md:px-1 px-2 py-3">Delete</th>
          <th className="md:px-1 px-2 py-3">Bid</th>
        </tr>
      </thead>
    ) : (
      <div className="w-full text-center py-10">
        <h3 className="text-2xl font-medium text-gray-800 dark:text-gray-100">No Data Found! Please Login</h3>
        <Link to={"/login"} className="font-medium mt-5 btn btn-secondary">
          Login
        </Link>
      </div>
    )}

    <tbody data-aos="fade-up">
      {filteredData.map((task) => (
        <MyPostedSingle key={task._id} tasks={tasks} setTasks={setTasks} single={task} />
      ))}
    </tbody>
  </table>
</div>

  );
};
export default MyPostedTasksTable