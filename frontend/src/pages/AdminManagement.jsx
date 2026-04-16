import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getDepartmentsWithOfficials, createOfficial, updateOfficial, deleteOfficial } from "../api/adminApi";
import { getDepartments } from "../api/departmentApi";
import toast, { Toaster } from "react-hot-toast";
import avatar from "../assets/avataaars-1757352915302.svg";
import useUserStore from "../store/useUserStore";
import { logout } from "../api/userApi";
import LocationMap from "../component/LocationMap";

const AdminManagement = () => {
  const navigate = useNavigate();
  const clearUser = useUserStore((state) => state.clearUser);
  const user = useUserStore((state) => state.user);
  const [departmentsData, setDepartmentsData] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingOfficial, setEditingOfficial] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    authority_level: 1,
    location: "",
    latitude: null,
    longitude: null,
  });

  useEffect(() => {
    fetchDepartmentsData();
    fetchDepartments();
  }, []);

  const fetchDepartmentsData = async () => {
    try {
      setLoading(true);
      const data = await getDepartmentsWithOfficials();
      console.log("Departments data:", data);
      setDepartmentsData(data);
    } catch (error) {
      console.error("Failed to fetch departments:", error);
      console.error("Error response:", error.response?.data);
      console.error("Error status:", error.response?.status);
      
      if (error.response?.status === 401) {
        toast.error("Please login again");
        navigate("/login");
      } else if (error.response?.status === 403) {
        toast.error("You don't have permission to access this page");
        navigate("/loksabha");
      } else {
        toast.error(error.response?.data?.error || "Failed to load departments");
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const data = await getDepartments();
      setDepartments(data.results || data);
    } catch (error) {
      console.error("Failed to fetch departments:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingOfficial) {
        await updateOfficial(editingOfficial.id, formData);
        toast.success("Official updated successfully!");
      } else {
        await createOfficial(formData);
        toast.success("Official created successfully!");
      }
      setShowModal(false);
      resetForm();
      fetchDepartmentsData();
    } catch (error) {
      console.error("Failed to save official:", error);
      toast.error(error.response?.data?.error || "Failed to save official");
    }
  };

  const handleEdit = (official) => {
    setEditingOfficial(official);
    setFormData({
      name: official.name,
      email: official.email,
      password: "",
      department: official.department,
      authority_level: official.authority_level,
      location: official.location || "",
      latitude: official.latitude,
      longitude: official.longitude,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this official?")) return;
    
    try {
      await deleteOfficial(id);
      toast.success("Official deleted successfully!");
      fetchDepartmentsData();
    } catch (error) {
      console.error("Failed to delete official:", error);
      toast.error("Failed to delete official");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      department: "",
      authority_level: 1,
      location: "",
      latitude: null,
      longitude: null,
    });
    setEditingOfficial(null);
  };

  const handleLogout = () => {
    logout();
    clearUser();
    navigate("/login");
  };

  const getLevelName = (level) => {
    const levels = {
      1: "Junior Officer",
      2: "Senior Officer",
      3: "Department Head"
    };
    return levels[level] || `Level ${level}`;
  };

  return (
    <div className="min-h-screen w-full bg-[#0f172a]">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-2 p-4 border-b border-gray-700 bg-gray-900">
        <div className="flex items-center gap-4">
          {selectedDepartment ? (
            <button
              onClick={() => setSelectedDepartment(null)}
              className="text-gray-300 hover:text-white flex items-center gap-2"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              <span>Back to Departments</span>
            </button>
          ) : (
            <button
              onClick={() => navigate("/loksabha")}
              className="text-gray-300 hover:text-white"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
          )}
          <h2 className="text-xl md:text-2xl font-bold text-white">
            {selectedDepartment ? `${selectedDepartment.name} - Officials` : "Manage Officials"}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {user && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-gray-800 rounded-lg border border-gray-700">
              <span className="material-symbols-outlined text-purple-400 text-sm">admin_panel_settings</span>
              <div className="text-xs text-white">
                <p className="font-semibold">{user.name}</p>
                <p className="text-gray-400">Super Admin</p>
              </div>
            </div>
          )}

          <div className="relative">
            <div
              className="bg-center bg-cover rounded-full border-2 border-gray-700 w-10 h-10 cursor-pointer hover:border-purple-400 transition-all"
              style={{ backgroundImage: `url(${avatar})` }}
              onMouseEnter={() => setDropdownOpen(true)}
            ></div>

            {dropdownOpen && (
              <div 
                className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-xl shadow-2xl z-50 border border-gray-700"
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div className="py-2">
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      navigate("/loksabha");
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-700 transition-colors text-left text-white"
                  >
                    <span className="material-symbols-outlined text-gray-400">home</span>
                    <span>Home</span>
                  </button>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      navigate("/analysis");
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-700 transition-colors text-left text-white"
                  >
                    <span className="material-symbols-outlined text-gray-400">analytics</span>
                    <span>Analytics</span>
                  </button>
                  <div className="border-t border-gray-700 my-2"></div>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-500/10 transition-colors text-left text-red-400"
                  >
                    <span className="material-symbols-outlined">logout</span>
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 md:p-8">
        {loading ? (
          <div className="text-center text-gray-400 py-12">Loading...</div>
        ) : selectedDepartment ? (
          // Show officials for selected department
          <div>
            <div className="mb-6 flex justify-between items-center">
              <p className="text-gray-400">
                Manage officials in {selectedDepartment.name} department
              </p>
              <button
                onClick={() => {
                  resetForm();
                  setFormData({ ...formData, department: selectedDepartment.id });
                  setShowModal(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-green-400 text-gray-900 rounded-lg font-semibold hover:bg-green-500 transition-colors"
              >
                <span className="material-symbols-outlined">add</span>
                Add Official
              </button>
            </div>

            {/* Officials List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedDepartment.officials.length > 0 ? (
                selectedDepartment.officials.map((official) => (
                  <div key={official.id} className="bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-700 hover:border-green-400 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1">{official.name}</h3>
                        <p className="text-sm text-gray-400 mb-2">{official.email}</p>
                      </div>
                      <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-semibold">
                        Level {official.authority_level}
                      </span>
                    </div>
                    
                    <div className="mb-3">
                      <p className="text-sm text-gray-300 font-semibold mb-1">
                        {getLevelName(official.authority_level)}
                      </p>
                      {official.location && (
                        <p className="text-xs text-gray-400 flex items-start gap-1">
                          <span className="material-symbols-outlined text-sm">location_on</span>
                          <span>{official.location}</span>
                        </p>
                      )}
                    </div>

                    <div className="mb-4 p-3 bg-gray-900 rounded-lg">
                      <p className="text-xs text-gray-400 mb-1">Assigned Problems</p>
                      <p className="text-2xl font-bold text-green-400">
                        {official.assigned_issues_count || 0}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(official)}
                        className="flex-1 px-3 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors text-sm font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(official.id)}
                        className="flex-1 px-3 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors text-sm font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <span className="material-symbols-outlined text-6xl text-gray-600 mb-3">person_off</span>
                  <p className="text-gray-400">No officials in this department yet</p>
                  <button
                    onClick={() => {
                      resetForm();
                      setFormData({ ...formData, department: selectedDepartment.id });
                      setShowModal(true);
                    }}
                    className="mt-4 px-4 py-2 bg-green-400 text-gray-900 rounded-lg font-semibold hover:bg-green-500 transition-colors"
                  >
                    Add First Official
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          // Show departments list
          <div>
            <div className="mb-6">
              <p className="text-gray-400">Select a department to manage its officials</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departmentsData.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDepartment(dept)}
                  className="bg-gray-800 p-6 rounded-xl shadow-lg border-2 border-gray-700 hover:border-green-400 transition-all text-left group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                        {dept.name}
                      </h3>
                      {dept.description && (
                        <p className="text-sm text-gray-400">{dept.description}</p>
                      )}
                    </div>
                    <span className="material-symbols-outlined text-gray-400 group-hover:text-green-400 transition-colors">
                      arrow_forward
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-700">
                    <div className="text-center">
                      <p className="text-xs text-gray-400 mb-1">Level 1</p>
                      <p className="text-lg font-bold text-blue-400">
                        {dept.officials.filter(o => o.authority_level === 1).length}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-400 mb-1">Level 2</p>
                      <p className="text-lg font-bold text-yellow-400">
                        {dept.officials.filter(o => o.authority_level === 2).length}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-400 mb-1">Level 3</p>
                      <p className="text-lg font-bold text-purple-400">
                        {dept.officials.filter(o => o.authority_level === 3).length}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <p className="text-sm text-gray-400">
                      Total Officials: <span className="font-bold text-white">{dept.officials.length}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-gray-800 rounded-xl p-6 w-full max-w-2xl my-8">
            <h3 className="text-xl font-bold text-white mb-4">
              {editingOfficial ? "Edit Official" : "Add New Official"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Password {editingOfficial && "(leave blank to keep current)"}
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required={!editingOfficial}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Department *</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Authority Level *</label>
                  <select
                    value={formData.authority_level}
                    onChange={(e) => setFormData({ ...formData, authority_level: parseInt(e.target.value) })}
                    required
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-green-400 focus:outline-none"
                  >
                    <option value={1}>Level 1 - Junior Officer</option>
                    <option value={2}>Level 2 - Senior Officer</option>
                    <option value={3}>Level 3 - Department Head</option>
                  </select>
                </div>
              </div>

              <div>
                <LocationMap 
                  onSelect={(locationData) => {
                    setFormData(prev => ({
                      ...prev,
                      location: locationData.address,
                      latitude: locationData.lat,
                      longitude: locationData.lng
                    }));
                  }} 
                />
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-green-400 text-gray-900 rounded-lg font-semibold hover:bg-green-500 transition-colors"
                >
                  {editingOfficial ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManagement;
