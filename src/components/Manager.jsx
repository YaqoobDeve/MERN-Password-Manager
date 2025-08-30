import { useState, useEffect } from "react";
import { IoIosEyeOff, IoIosCopy, IoIosEye } from "react-icons/io";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import "react-toastify/dist/ReactToastify.css";

const Manager = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);

  const getPasswords = async () => {
    let req = await fetch("http://localhost:8080/");
    let password = await req.json();
    setPasswordArray(password);
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!", {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: true,
      theme: "dark",
      transition: Bounce,
    });
  };

  const togglePassword = () => setShowPassword(!showPassword);

  const savePass = async () => {
    if (
      form.site.trim().length > 3 &&
      form.username.trim().length > 3 &&
      form.password.trim().length > 3
    ) {
      const newEntry = { ...form, id: uuidv4() };
      const updatedArray = [...passwordArray, newEntry];
      setPasswordArray(updatedArray);

      await fetch("http://localhost:8080/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEntry),
      });

      toast.success("Password saved!", {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: true,
        theme: "dark",
        transition: Bounce,
      });

      setForm({ site: "", username: "", password: "" });
    } else {
      toast.error("❌ Please fill all fields correctly", {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: true,
        theme: "dark",
        transition: Bounce,
      });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDelete = async (id) => {
    setPasswordArray(passwordArray.filter((item) => item.id !== id));

    await fetch("http://localhost:8080/", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
  };

  const handleEdit = (id) => {
    setForm(passwordArray.filter((item) => item.id === id)[0]);
    setPasswordArray(passwordArray.filter((item) => item.id !== id));
  };

  // 🔑 Trigger save on Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      savePass();
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 shadow-xl rounded-2xl p-8 text-white">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-cyan-400 tracking-tight">
              PassMan
            </h1>
            <p className="text-gray-400 mt-2 text-lg">
              Minimal & Secure Password Manager 🔐
            </p>
          </div>

          {/* Input Form */}
          <div className="space-y-5" onKeyDown={handleKeyDown}>
            <input
              value={form.site}
              onChange={handleChange}
              name="site"
              placeholder="🌐 Website URL"
              className="w-full px-4 py-3 rounded-xl bg-slate-800 text-white border border-slate-700 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500 outline-none transition"
              type="text"
            />

            <input
              value={form.username}
              onChange={handleChange}
              name="username"
              placeholder="👤 Username"
              className="w-full px-4 py-3 rounded-xl bg-slate-800 text-white border border-slate-700 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500 outline-none transition"
              type="text"
            />

            <div className="relative">
              <input
                name="password"
                onChange={handleChange}
                value={form.password}
                placeholder="🔑 Password"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 text-white border border-slate-700 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500 outline-none transition"
                type={showPassword ? "text" : "password"}
              />
              <span
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-xl text-cyan-400 hover:text-cyan-300"
                onClick={togglePassword}
              >
                {showPassword ? <IoIosEyeOff /> : <IoIosEye />}
              </span>
            </div>

            <button
              onClick={savePass}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-md"
            >
              ➕ Add Password
            </button>
          </div>

          {/* Saved Passwords */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold text-cyan-300">
              Saved Passwords
            </h2>

            {passwordArray.length === 0 && (
              <p className="text-gray-500 mt-3">No passwords saved yet.</p>
            )}

            {passwordArray.length > 0 && (
              <div className="overflow-x-auto mt-4">
                <table className="w-full border-collapse rounded-xl overflow-hidden">
                  <thead className="bg-slate-800 text-cyan-400">
                    <tr>
                      <th className="py-3 px-4 text-left">Site</th>
                      <th className="py-3 px-4 text-left">Username</th>
                      <th className="py-3 px-4 text-left">Password</th>
                      <th className="py-3 px-4 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-slate-700 text-gray-200">
                    {passwordArray.map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-slate-600 transition-colors"
                      >
                        <td className="py-3 px-4 break-all">
                          <div className="flex items-center gap-2">
                            <span>{item.site}</span>
                            <button
                              onClick={() => copyText(item.site)}
                              className="text-cyan-400 hover:text-cyan-300"
                              title="Copy site"
                            >
                              <IoIosCopy />
                            </button>
                          </div>
                        </td>

                        <td className="py-3 px-4 break-all">
                          <div className="flex items-center gap-2">
                            <span>{item.username}</span>
                            <button
                              onClick={() => copyText(item.username)}
                              className="text-cyan-400 hover:text-cyan-300"
                              title="Copy username"
                            >
                              <IoIosCopy />
                            </button>
                          </div>
                        </td>

                        <td className="py-3 px-4 break-all">
                          <div className="flex items-center gap-2">
                            <span>{"*".repeat(item.password.length)}</span>
                            <button
                              onClick={() => copyText(item.password)}
                              className="text-cyan-400 hover:text-cyan-300"
                              title="Copy password"
                            >
                              <IoIosCopy />
                            </button>
                          </div>
                        </td>

                        <td className="py-3 px-4">
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="text-red-400 hover:text-red-300 font-medium"
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => handleEdit(item.id)}
                              className="text-yellow-400 hover:text-yellow-300 font-medium"
                            >
                              Edit
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Manager;
