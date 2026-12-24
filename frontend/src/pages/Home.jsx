import { useState } from "react";
import { toast, Bounce } from "react-toastify";
import api from "../api";

const Home = () => {
  
  const [form,setForm] = useState({
    name: "",
    email: "",
    message: "",
    rating: 5,
  });

  const handleChange = (e) => {
    setForm({
        ...form,
        [e.target.name]: e.target.value
    })
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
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
    }catch(error){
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
  const getFeedback = async ()=> {
    try{
        const res = await api.get("/feedback");
        setFeedback(res.data);
    }catch(error){
        console.log(error);
    }
  };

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
    </div>
  )
};

export default Home;