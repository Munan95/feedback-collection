import { useState } from "react";
import { toast, Bounce } from "react-toastify";
import api from "../api";
import { useEffect } from "react";

const Home = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    rating: 5,
  });

  const [feedback, setFeedback] = useState([]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("feedback/create", form);

      setForm({
        name: "",
        email: "",
        message: "",
        rating: 5,
      });

      toast.success('Feedback submit success!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });

      getFeedback();
    } catch (error) {
      toast.error('Feedback submit fail!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }
  };

  //Get Feedback
  const getFeedback = async () => {
    try {
      const res = await api.get("/feedback");
      setFeedback(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getFeedback();
  }, []);

  return (
    <div className="flex flex-col gap-3 min-h-screen justify-center items-center p-4 bg-emerald-50/30">
      <div className="flex flex-col gap-3 justify-center items-center bg-white rounded-2xl p-8">
        <p className="text-4xl">Feedback Collection App</p>
        <p className="text-xl">Submit your feedback</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
            className="border border-gray-100 p-2 rounded-xl"
          />

          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
            required
            className="border border-gray-100 p-2 rounded-xl"
          />

          <textarea
            type="text"
            name="message"
            placeholder="Your message"
            value={form.message}
            onChange={handleChange}
            required
            className="border border-gray-100 p-2 rounded-xl"
          ></textarea>

          <select name="rating" value={form.rating} onChange={handleChange}>
            <option value="1">1 Star</option>
            <option value="2">2 Star</option>
            <option value="3">3 Star</option>
            <option value="4">4 Star</option>
            <option value="5">5 Star</option>
          </select>

          <button type="submit" className="bg-emerald-600 p-2 rounded-xl hover:bg-emerald-700">
            Submit Feedback
          </button>
        </form>

      </div>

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
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {feedback.map((item, index) => (
              <tr key={index} className="even:bg-gray-50 hover:bg-emerald-50">
                <td className="px-4 py-3 text-gray-800">{item.name}</td>
                <td className="px-4 py-3 text-gray-600">{item.email}</td>
                <td className="px-4 py-3 text-gray-600 wrap-break-words max-w-xs">{item.message}</td>
                <td className="px-4 py-3 text-gray-800">{item.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
};

export default Home;