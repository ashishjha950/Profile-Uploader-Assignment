import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const api = import.meta.env.VITE_API_URL || "http://localhost:5000";

const App = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    profilePhoto: null, // base64 string
  });
  const [loading, setLoading] = useState(false);
  const [profiles, setProfiles] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, profilePhoto: reader.result })); // base64
    };
    reader.readAsDataURL(file);
  };

  const fetchProfiles = async () => {
    try {
      const res = await axios.get(`${api}/api/users`);
      setProfiles(res.data || []); // save to state
    } catch (err) {
      console.log("Error fetching profiles:", err);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.age || !form.profilePhoto) {
      toast.error("Please fill all fields and select a photo");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${api}/api/users`, form);

      if (res.data?.success) {
        toast.success("User Registered Successfully!");
        setForm({ name: "", email: "", age: "", profilePhoto: null });
        e.target.reset();
        fetchProfiles(); // refresh list
      } else {
        toast.error("Something went wrong!");
      }
    } catch (err) {
      console.log(err);
      const msg =
        err.response?.data?.message || err.message || "Something went wrong!";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-4 space-y-6">
      {/* Form */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          Register User
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="w-full border p-2 rounded-lg text-gray-700"
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Submitting…" : "Submit"}
          </button>
        </form>
      </div>

      {/* Profiles List */}
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">All Profiles</h2>
        {profiles.length === 0 ? (
          <p className="text-gray-500">No profiles found.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {profiles.map((profile, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 flex items-center space-x-4 shadow-sm"
              >
                {profile.profilePhoto && (
                  <img
                    width={50}
                    src={profile.profilePhoto}
                    alt={profile.name}
                    className="w-16 h-16 rounded-full object-cover border"
                  />
                )}
                <div>
                  <h3 className="font-medium text-gray-800">{profile.name}</h3>
                  <p className="text-gray-600 text-sm">{profile.email}</p>
                  <p className="text-gray-500 text-sm">Age: {profile.age}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default App;
