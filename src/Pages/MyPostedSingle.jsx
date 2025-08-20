import React, { use } from "react";
import "aos/dist/aos.css";
import { FaTasks } from "react-icons/fa";

import { TfiTimer } from "react-icons/tfi";
import { BsCurrencyDollar } from "react-icons/bs";
import { Link } from "react-router";
import { AiOutlineDelete } from "react-icons/ai";
import { FaRegEdit } from "react-icons/fa";
import { FaHammer } from "react-icons/fa";
import { AuthContext } from "../Context/AuthProvider";
import Swal from "sweetalert2";

const MyPostedSingle = ({ single, tasks, setTasks }) => {
  const { handleBidCount } = use(AuthContext);
  const { _id } = single;

  const handleDelete = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://freelance-task-marketplace-server-one.vercel.app/tasks/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
              });
              const remaining = tasks.filter((task) => task._id !== _id);
              setTasks(remaining);
            }
          });
      }
    });
  };
  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-700 border-b dark:border-gray-600">
      {/* Task Title */}
      <td className="px-4 py-3">
        <div className="flex items-center text-gray-800 dark:text-gray-200">
          <FaTasks className="mr-2 text-purple-500" />
          <span className="font-medium">{single.title}</span>
        </div>
      </td>

      {/* Deadline */}
      <td className="hidden md:table-cell px-4 py-3">
        <div className="flex items-center text-gray-800 dark:text-gray-200">
          <TfiTimer className="mr-2 text-yellow-500" />
          <span>{new Date(single.deadline).toLocaleDateString()}</span>
        </div>
      </td>

      {/* Budget */}
      <td className="hidden md:table-cell px-4 py-3">
        <div className="flex items-center text-gray-800 dark:text-gray-200">
          <BsCurrencyDollar className="mr-2 text-green-500" />
          <span>{single.budget}</span>
        </div>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <Link
          to={`/updateTasks/${_id}`}
          className="flex items-center text-blue-500 hover:text-blue-700 dark:hover:text-blue-300"
          title="Edit"
        >
          <FaRegEdit size={18} />
        </Link>
      </td>

      <td>
        <button
          onClick={() => handleDelete(single._id)}
          className="flex items-center text-red-500 hover:text-red-700 dark:hover:text-red-300"
          title="Delete"
        >
          <AiOutlineDelete size={18} />
        </button>
      </td>

      <td>
        <button
          onClick={() => {
            Swal.fire({
              title: "Bid successfully placed",
              icon: "success",
              draggable: true,
            });
            handleBidCount(single._id);
          }}
          className="flex items-center text-purple-500 hover:text-purple-700 dark:hover:text-purple-300"
          title="Bids"
        >
          <FaHammer size={18} />
        </button>
      </td>
    </tr>
  );
};

export default MyPostedSingle;
