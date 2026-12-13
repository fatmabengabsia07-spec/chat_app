import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/useThemeStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Users, Search, Trash, Plus } from "lucide-react";
import { motion } from "framer-motion";
import ConfirmModal from "./modals/ConfirmModal";
import { toast } from "react-hot-toast";  

const Sidebar = () => {
  const {
    getUsers,
    users,
    selectedUser,
    setSelectedUser,
    isUsersLoading,
    deleteFriend,
    getGroups,
    createGroup,
    groups,
    deleteGroup, 
  } = useChatStore();

  const { onlineUsers } = useAuthStore();
  const { theme } = useThemeStore();

  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [showError, setShowError] = useState(false);


  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupMembers, setGroupMembers] = useState([]);

  const [groupToDelete, setGroupToDelete] = useState(null); // 🆕
  const [isGroupDeleteModalOpen, setIsGroupDeleteModalOpen] = useState(false); // 🆕 

  useEffect(() => {
    getUsers();
    getGroups();
  }, [getUsers, getGroups]);

  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (userToDelete) {
      deleteFriend(userToDelete._id);
      if (selectedUser?._id === userToDelete._id) {
        setSelectedUser(null);
      }
    }
    setIsModalOpen(false);
  };

  const handleCreateGroup = async () => {
    if (!groupName || groupMembers.length === 0) return;
    await createGroup({ name: groupName, members: groupMembers });
    setGroupName("");
    setGroupMembers([]);
    setIsGroupModalOpen(false);
  };

  const handleSelectGroup = (group) => {
    setSelectedUser({ ...group, isGroup: true });
  };

  const toggleGroupMember = (user) => {
    setGroupMembers((prev) =>
      prev.includes(user._id)
        ? prev.filter((id) => id !== user._id)
        : [...prev, user._id]
    );
  };

  const handleGroupDeleteClick = (group) => {
    setGroupToDelete(group);
    setIsGroupDeleteModalOpen(true);
  };

  const handleConfirmGroupDelete = async () => {
    if (groupToDelete) {
      await deleteGroup(groupToDelete._id);
      toast.success("Groupe supprimé avec succès");
      if (selectedUser?._id === groupToDelete._id) {
        setSelectedUser(null);
      }
    }
    setIsGroupDeleteModalOpen(false);
  };

  const filteredUsers = users
    .filter((user) => {
      const matchesSearch = user.fullName
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const isOnline = onlineUsers.includes(user._id);
      return matchesSearch && (showOnlineOnly ? isOnline : true);
    })
    .sort((a, b) => onlineUsers.includes(b._id) - onlineUsers.includes(a._id));

  const filteredGroups = groups.filter((group) => {
    return group.name.toLowerCase().includes(searchQuery.toLowerCase()) && (!showOnlineOnly || group.members.some(member => onlineUsers.includes(member)));
  });

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside
      className={`h-full w-20 lg:w-72 transition-all duration-300 ease-in-out ${theme === "dark" ? "bg-transparent border-r border-gray-800" : "bg-white border-r border-gray-200"} shadow-xl flex flex-col`}
    >
      <div className={`p-5 border-b ${theme === "dark" ? "border-gray-800" : "border-gray-200"}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="text-primary w-6 h-6" />
            <span className={`font-semibold text-lg hidden lg:block ${theme === "dark" ? "text-white" : "text-gray-800"}`}>
              Contacts
            </span>
          </div>
          <button
            className="text-primary hover:scale-110 transition-transform"
            onClick={() => setIsGroupModalOpen(true)}
            title="Créer un groupe"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 relative">
          <div
            className={`hidden lg:flex items-center gap-2 rounded-full px-4 py-2 shadow-sm transition-all ${theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-800"}`}
          >
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm focus:outline-none placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="mt-3 hidden lg:flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="checkbox checkbox-sm"
            />
            <span className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
              Online only
            </span>
          </label>
          <span className={`text-xs ${theme === "dark" ? "text-gray-500" : "text-gray-500"}`}>
            ({onlineUsers.length - 1} online)
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
        {/* Afficher les groupes uniquement si "Online Only" est désactivé */}
        {!showOnlineOnly && filteredGroups.map((group) => (
          <motion.div
            key={group._id}
            whileHover={{ scale: 1.03 }}
            className={`p-2 rounded-lg cursor-pointer transition-all duration-200 shadow-sm flex items-center justify-between ${
              selectedUser?._id === group._id
                ? theme === "dark"
                  ? "bg-gray-700 ring-2 ring-primary"
                  : "bg-gray-200 ring-2 ring-primary/30"
                : theme === "dark"
                ? "hover:bg-gray-800"
                : "hover:bg-gray-100"
            }`}
          >
            <button
              onClick={() => handleSelectGroup(group)}
              className="flex gap-3 items-center flex-1"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-white text-sm font-bold">
                {group.name.charAt(0).toUpperCase()}
              </div>
              <div className="hidden lg:block text-left">
                <p
                  className={`font-medium ${theme === "dark" ? "text-white" : "text-gray-800"}`}
                >
                  {group.name}
                </p>
                <p className="text-xs text-gray-400">
                  {group.members.length} membres
                </p>
              </div>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleGroupDeleteClick(group);
              }}
              className="p-1 hover:text-red-600 text-red-400"
            >
              <Trash className="w-5 h-5" />
            </button>
          </motion.div>
        ))}

        {/* Afficher les utilisateurs */}
        {filteredUsers.map((user) => (
          <motion.div
            key={user._id}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
            className={`flex items-center justify-between gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 shadow-sm ${selectedUser?._id === user._id ? theme === "dark" ? "bg-gray-700 ring-2 ring-primary" : "bg-gray-200 ring-2 ring-primary/30" : theme === "dark" ? "hover:bg-gray-800" : "hover:bg-gray-100"}`}
          >
            <button
              onClick={() => setSelectedUser(user)}
              className="flex items-center gap-3 flex-1"
            >
              <div className="relative">
                <img
                  src={user.profilePic || "/avatar.png"}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                />
                {onlineUsers.includes(user._id) && (
                  <span className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-green-500 ring-2 ring-white" />
                )}
              </div>
              <div className="hidden lg:block text-left">
                <p className={`font-medium truncate ${theme === "dark" ? "text-white" : "text-gray-800"}`}>
                  {user.fullName}
                </p>
                <p className={`${onlineUsers.includes(user._id) ? "text-green-500" : "text-gray-400"} text-xs`}>
                  {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                </p>
              </div>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteClick(user);
              }}
              className="p-1 hover:text-red-600 text-red-400"
            >
              <Trash className="w-5 h-5" />
            </button>
          </motion.div>
        ))}

        <ConfirmModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleConfirmDelete}
          title="Remove Contact"
          message={`Are you sure you want to remove ${userToDelete?.fullName} from your contacts?`}
        />

        <ConfirmModal
          isOpen={isGroupDeleteModalOpen}
          onClose={() => setIsGroupDeleteModalOpen(false)}
          onConfirm={handleConfirmGroupDelete}
          title="Supprimer le groupe"
          message={`Es-tu sûr de vouloir supprimer le groupe "${groupToDelete?.name}" ? Cette action est irréversible.`}
        />

{isGroupModalOpen && (
  <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
    <div
      className={`rounded-2xl w-full max-w-md p-6 shadow-xl transition-colors ${
        theme === "dark" ? "bg-zinc-900 text-white" : "bg-white text-zinc-900"
      }`}
    >
      <h2 className="text-xl font-bold mb-4 text-center">Create a New Group</h2>

      <input
        type="text"
        className={`w-full mb-3 px-4 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 ${
          theme === "dark"
            ? "bg-zinc-800 border-zinc-700 focus:ring-indigo-500"
            : "bg-zinc-100 border-zinc-300 focus:ring-indigo-600"
        }`}
        placeholder="Group Name"
        value={groupName}
        onChange={(e) => setGroupName(e.target.value)}
      />

      {/* Error message for empty group name */}
      {showError && groupName === "" && (
        <p className="text-sm text-red-500 mb-3">Group name cannot be empty.</p>
      )}

      <div className="max-h-48 overflow-y-auto rounded border p-2 mb-4 text-sm space-y-2">
        {users.map((user) => (
          <label
            key={user._id}
            className="flex items-center gap-2 px-2 py-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 transition cursor-pointer"
          >
            <input
              type="checkbox"
              checked={groupMembers.includes(user._id)}
              onChange={() => toggleGroupMember(user)}
              className="accent-indigo-500"
            />
            <span>{user.fullName}</span>
          </label>
        ))}
      </div>

      {/* Error message if no users are selected */}
      {showError && groupMembers.length === 0 && (
        <p className="text-sm text-red-500 mb-3">Please select at least one member.</p>
      )}

      <div className="flex justify-end gap-3 mt-4">
        <button
          onClick={() => setIsGroupModalOpen(false)}
          className="px-4 py-2 rounded-lg border text-sm transition hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            if (groupName === "" || groupMembers.length === 0) {
              setShowError(true); 
              return; 
            }
            handleCreateGroup(); 
          }}
          className="px-4 py-2 rounded-lg text-sm bg-indigo-600 text-white hover:bg-indigo-700 transition"
        >
          Create
        </button>
      </div>
    </div>
  </div>
)}





        {filteredUsers.length === 0 && (
          <div className={`text-center text-sm py-6 ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
            No contacts found.
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
