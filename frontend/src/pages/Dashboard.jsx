import { useState,useEffect } from "react";
import api from "../api";
import { Trash } from "lucide-react";
import Swal from "sweetalert2";

const Dashboard = () => {

  const [feedback, setFeedback] = useState([]);

  //Get Feedback
  const getFeedback = async () => {
    try {
      const res = await api.get("/feedback/admin/all");
      setFeedback(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFeedback();
  }, []);

  //Delete
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed)

        await api.delete(`feedback/admin/${id}`);
        getFeedback();
        
        Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });
    });
  };

  return (
    <div className="flex flex-col gap-3 min-h-screen justify-center items-center p-4 bg-emerald-50/30">

      <div className="w-full max-w-4xl bg-white rounded-2xl p-8 shadow-md overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="mb-4 text-2xl font-semibold text-gray-800">
            Feedback submision
          </caption>
          <thead className="bg-emerald-600 text-white">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Name</th>
              <th scope="col" className="px-4 py-3 font-semibold">Email</th>
              <th scope="col" className="px-4 py-3 font-semibold">Message</th>
              <th scope="col" className="px-4 py-3 font-semibold">Rating</th>
              <th scope="col" className="px-4 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {feedback.map((item, index) => (
              <tr key={index} className="even:bg-gray-50 hover:bg-emerald-50">
                <td className="px-4 py-3 text-gray-800">{item.name}</td>
                <td className="px-4 py-3 text-gray-600">{item.email}</td>
                <td className="px-4 py-3 text-gray-600 wrap-break-words max-w-xs">{item.message}</td>
                <td className="px-4 py-3 text-gray-800">{item.rating}</td>
                <td className="px-4 py-3 text-gray-800">
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="rounded px-1 py-1 text-rose-400 transition hover:text-rose-500"
                  >
                    <Trash strokeWidth={2} className="size-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Dashboard;