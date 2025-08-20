import React, { use, useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Helmet } from "react-helmet-async";
import { AuthContext } from "../Context/AuthProvider";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";
const UpdateTasks = () => {
  const { user } = use(AuthContext);
  const [selectedDate, setSelectedDate] = useState(null);
const myTask=useLoaderData()
const {title,category,description,budget}= myTask
useEffect(() => {
  if (myTask?.deadline) {
    setSelectedDate(new Date(myTask.deadline));
  }
}, [myTask]);
  const handleUpdateForm = (e) => {
    e.preventDefault();

    const form=e.target
   
    
    const formData= new FormData(form)
    const updatedTaskData=Object.fromEntries(formData.entries())
   
    // send updatedtask to db

    fetch(`https://freelance-task-marketplace-server-one.vercel.app/tasks/${myTask._id}`,{
        method:"PUT",
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(updatedTaskData)
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.modifiedCount){
       Swal.fire({
         title: "Task Updated Successfully",
         icon: "success",
         draggable: true
       });

      //  form.reset()
      //  setSelectedDate(null)
    }
    })
    .catch(err=>{
      Swal.fire({
         title: err.messae,
         icon: "error",
         draggable: true
       });
    })

  };
  
  return (
    <div>
      
      <div className="hero bg-base-200 min-h-screen w-full">
        <Helmet>
        <title>Freelance Zone - Update Task</title>
      </Helmet>
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="card bg-base-100 w-full max-w-2xl shrink-0 shadow-2xl ">
            <h3 className="text-2xl text-center font-semibold p-5">
              Update Your Tasks
            </h3>
            <form
              onSubmit={handleUpdateForm}
              className="card-body grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div className="w-full md:col-span-2">
                <label className="label text-black ">Title</label>
                <input
                  type="text"
                  className="input w-full border-violet-700"
                  placeholder="Add your title"
                  name="title"
                  required
                  defaultValue={title}
                />
              </div>
              <div className="w-full md:col-span-1">
                <label className="label text-black ">Category</label>
                <fieldset className="fieldset">
                  <select
                    defaultValue={category}
                    className="select w-full border-violet-700"
                    name="category"
                    required
                    
                  >
                    <option disabled={true} >Pick a category</option>
                    <option>Web Development</option>
                    <option>Digital Marketing</option>
                    <option>UI/UX Design</option>
                    <option>Graphic Design</option>
                    <option>Data Analysis</option>
                  </select>
                </fieldset>
              </div>
              <div className="md:col-span-3">
                <label className="label text-black ">Description</label>
                <textarea
                  type="text"
                  placeholder="Enter Description Here"
                  className="textarea  w-full border-violet-700 "
                  name="description"
                  required
                  defaultValue={description}
                ></textarea>
              </div>
              <div className="  md:col-span-2">
                <label className="label text-black">Deadline</label> <br />
                <DatePicker
                  selected={selectedDate}
                  onChange={(date) => setSelectedDate(date)}
                  className="input w-full border-violet-700"
                  placeholderText="Select a deadline"
                  dateFormat="yyyy-MM-dd"
                  name="deadline"
                  required
                  
                  
                />
              </div>
              <div className="md:col-span-1">
                <label className="label text-black">Budget</label>
                <input
                  type="number"
                  className="input w-full border-violet-700"
                  placeholder="Amount"
                  name="budget"
                  required
                  defaultValue={budget}
                />
              </div>

              <div className="md:col-span-2">
                <label className="label text-black">Email</label>
                <input
                  type="email"
                  className="input w-full border-violet-700"
                  placeholder="Email"
                  // defaultValue={setUser(`${user.email}`)}
                  defaultValue={user && user.email}
                  readOnly
                  name="email"
                  required
                />
              </div>
              <div className="md:col-span-1">
                <label className="label text-black">Name</label>
                <input
                  type="text"
                  className="input w-full border-violet-700"
                  placeholder="Username"
                  // defaultValue={`${user.displayName}`}
                  defaultValue={user && user.displayName}
                  readOnly
                  name="username"
                  required
                />
              </div>

              <div className="md:col-span-3">
                <button type="submit" className="btn btn-neutral mt-4 w-full">
                  Update task
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateTasks;
