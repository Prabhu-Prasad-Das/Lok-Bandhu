import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useUserStore from "../store/useUserStore";
import { logout } from "../api/userApi";
import avatar from "../assets/avataaars-1757352915302.svg";

const ProfilePage = () => {
  const navigate = useNavigate();
  const user = useUserStore((state) => state.user);
  const clearUser = useUserStore((state) => state.clearUser);
  
  const [username, setUsername] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [profileImage, setProfileImage] = useState(avatar);

  const getUserRoleDisplay = (role, level) => {
    if (role === "PUBLIC") return "Citizen";
    if (role === "ADMIN") {
      if (level === 3) return "Admin (Department Head)";
      return "Official";
    }
    return "User";
  };

  const getPositionName = (level) => {
    const positions = {
      1: "Junior Officer",
      2: "Senior Officer",
      3: "Department Head"
    };
    return positions[level] || `Level ${level} Officer`;
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleLogout = () => {
    logout();
    clearUser();
    navigate("/login");
  };

  const handleSave = () => {
    // Handle save logic here (API call or state update)
    console.log({ username, email, profileImage });
    alert("Changes saved!");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] font-sans text-white px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back
        </button>
        <h1 className="text-4xl font-bold tracking-tight">Profile Settings</h1>
        <p className="text-gray-400 mt-2">Manage your account information</p>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Card */}
        <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Image */}
            <div className="flex flex-col items-center gap-4">
              <div
                className="w-32 h-32 bg-center bg-cover rounded-full border-4 border-green-400"
                style={{ backgroundImage: `url(${profileImage})` }}
              ></div>
              <label className="flex items-center justify-center gap-2 rounded-full h-10 px-5 bg-green-400 hover:bg-green-500 text-gray-900 text-sm font-bold cursor-pointer transition-colors">
                <span className="material-symbols-outlined text-sm">upload</span>
                Upload Photo
                <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
              </label>
              <p className="text-xs text-gray-400">PNG, JPG up to 10MB</p>
            </div>

            {/* User Info */}
            <div className="flex-1 w-full">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
                  <input
                    className="w-full rounded-xl bg-gray-700 px-4 h-12 text-white focus:outline-none focus:ring-2 focus:ring-green-400 border border-gray-600"
                    placeholder="Enter your name"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full rounded-xl bg-gray-700 px-4 h-12 text-white focus:outline-none focus:ring-2 focus:ring-green-400 border border-gray-600"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled
                  />
                  <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                </div>

                {user?.role === "ADMIN" && (
                  <>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Department</label>
                      <div className="w-full rounded-xl bg-gray-700 px-4 h-12 flex items-center text-gray-300 border border-gray-600">
                        {user.department_name || "Not assigned"}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">Position</label>
                      <div className="w-full rounded-xl bg-gray-700 px-4 h-12 flex items-center text-gray-300 border border-gray-600">
                        {getPositionName(user.authority_level)}
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Role</label>
                  <div className="w-full rounded-xl bg-gray-700 px-4 h-12 flex items-center border border-gray-600">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user?.role === "ADMIN" 
                        ? user?.authority_level === 3
                          ? "bg-purple-500/20 text-purple-400"
                          : "bg-blue-500/20 text-blue-400"
                        : "bg-green-500/20 text-green-400"
                    }`}>
                      {getUserRoleDisplay(user?.role, user?.authority_level)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
          <h2 className="text-xl font-bold mb-4">Security</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">New Password</label>
              <input
                type="password"
                className="w-full rounded-xl bg-gray-700 px-4 h-12 placeholder:text-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-green-400 border border-gray-600"
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Confirm Password</label>
              <input
                type="password"
                className="w-full rounded-xl bg-gray-700 px-4 h-12 placeholder:text-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-green-400 border border-gray-600"
                placeholder="Confirm new password"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <button
            className="rounded-full h-12 px-8 bg-green-400 text-gray-900 font-bold hover:bg-green-500 transition-colors"
            onClick={handleSave}
          >
            Save Changes
          </button>
          <button
            className="rounded-full h-12 px-8 bg-red-500/20 text-red-400 font-bold hover:bg-red-500/30 transition-colors border border-red-500/50"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
