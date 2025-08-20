import React, { use, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";
import { AuthContext } from "../Context/AuthProvider";
const AddTask = () => {
    const {user}= use(AuthContext)
   
    
   
  const [selectedDate, setSelectedDate] = useState(null);
  const handleForm=e=>{
   e.preventDefault()
   const form=e.target
   const formData= new FormData(form)
const newFormData= Object.fromEntries(formData.entries())
   

    fetch('https://freelance-task-marketplace-server-one.vercel.app/tasks',{
        method:'POST',
        headers:{
            'content-type':'application/json'
        },
        body: JSON.stringify(newFormData)
    })
    .then(res=>res.json())
    .then(data=>{
    
        
if(data.insertedId){
    Swal.fire({
  title: "Task Added Successfully",
  icon: "success",
  draggable: true
});
}        
    })
   form.reset()
   
  }
 
  return (
    <div>
        <Helmet>
            <title>Freelance Zone - Add Task</title>
        </Helmet>
      <div className="hero bg-base-200 min-h-screen w-full">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="card bg-base-100 w-full max-w-2xl shrink-0 shadow-2xl ">
            <h3 className="text-2xl text-center font-semibold p-5">
              Describe the Work You Need Done
            </h3>
            <form onSubmit={handleForm} className="card-body grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="w-full md:col-span-2">
                <label className="label text-black ">Title</label>
                <input
                  type="text"
                  className="input w-full border-violet-700"
                  placeholder="Add your title"
                  name="title"
                  required
                />
              </div>
              <div className="w-full md:col-span-1">
                <label className="label text-black ">Category</label>
                <fieldset className="fieldset">
                  <select
                    // defaultValue="Pick a browser" 
                    className="select w-full border-violet-700"
                    name="category"
                    required
                  >
                    <option disabled={true}>Pick a category</option>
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
                />
              </div> 

              
             <div className="md:col-span-2">
                <label className="label text-black">Email</label>
                <input
                  type="email"
                  className="input w-full border-violet-700"
                  placeholder='Email'
                // defaultValue={setUser(`${user.email}`)}
                defaultValue={ user && user.email}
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
                <button  type="submit" className="btn btn-neutral mt-4 w-full">
                  Add task
                </button>
              </div> 
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
