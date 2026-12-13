import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "./useAuthStore";
import notificationSound from "../assets/sounds/notification.mp3";

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  groups: [],
  isUsersLoading: false,
  isMessagesLoading: false,
  isGroupsLoading: false,
  hasNewMessage: false,
  notificationSender: null,

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/users");
      set({ users: res.data });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessagesLoading: true, hasNewMessage: false, notificationSender: null });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
      set({ messages: [...messages, res.data] });
    } catch (error) {
      toast.error(error.response.data.message);
    }
  },

  deleteMessage: async (messageId) => {
    try {
      await axiosInstance.delete(`/messages/${messageId}`);
      set((state) => ({
        messages: state.messages.filter((msg) => msg._id !== messageId),
      }));
    } catch (err) {
      toast.error("Failed to delete message");
    }
  },

  setSelectedUser: (selectedUser) => set({ selectedUser, hasNewMessage: false, notificationSender: null }),

  subscribeToMessages: (callback) => {
    const socket = useAuthStore.getState().socket;
    if (!socket) return () => {};
  
    const handleMessage = (newMessage) => {
      const { selectedUser, messages, users } = get();
      const isCurrentChat =
        selectedUser?._id === newMessage.senderId || selectedUser?._id === newMessage.receiverId;
  
      const messageExists = messages.some(msg => msg._id === newMessage._id);
      if (messageExists) return;
  
      if (isCurrentChat) {
        set({ messages: [...messages, newMessage] });
      } else {
        const sender = users.find((u) => u._id === newMessage.senderId);
        set({
          hasNewMessage: true,
          notificationSender: sender ? sender.fullName : "Quelqu'un",
        });
        new Audio(notificationSound).play();
      }
  
      if (callback) callback(newMessage);
    };
  
    const handleDelete = (deletedMessageId) => {
      set((state) => ({
        messages: state.messages.filter((msg) => msg._id !== deletedMessageId),
      }));
    };
  
    socket.on("newMessage", handleMessage);
    socket.on("deleteMessage", handleDelete);
  
    return () => {
      socket.off("newMessage", handleMessage);
      socket.off("deleteMessage", handleDelete); 
    };
  },
  

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    socket?.off("newMessage");
  },

  deleteFriend: async (friendId) => {
    try {
      await axiosInstance.delete(`/friends/${friendId}`, { withCredentials: true });
      set((state) => ({
        users: state.users.filter((user) => user._id !== friendId),
      }));
      toast.success("Friend removed");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error removing friend");
    }
  },

  getGroups: async () => {
    set({ isGroupsLoading: true });
    try {
      const res = await axiosInstance.get("/groups", { withCredentials: true });
      set({ groups: res.data });
    } catch (error) {
      toast.error("Failed to fetch groups");
    } finally {
      set({ isGroupsLoading: false });
    }
  },

  createGroup: async (groupData) => {
    try {
      const res = await axiosInstance.post("/groups/create", groupData, {
        withCredentials: true,
      });
      set((state) => ({
        groups: [...state.groups, res.data],
      }));
      toast.success("Group created!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create group");
    }
  },

  sendGroupMessage: (groupId, messageData) => {
    const { socket, authUser } = useAuthStore.getState();
    const { selectedUser, messages } = get();

    if (!socket || !authUser) return toast.error("Not connected");

    const message = {
      ...messageData,
      senderId: authUser._id,
      createdAt: new Date().toISOString(),
    };

    socket.emit("sendGroupMessage", { groupId, message });

    if (selectedUser?._id === groupId) {
      set({ messages: [...messages, message] });
    }
  },

  deleteGroup: async (groupId) => {
    try {
      await axiosInstance.delete(`/groups/${groupId}`, { withCredentials: true });
      set((state) => ({
        groups: state.groups.filter((g) => g._id !== groupId),
      }));
      toast.success("Groupe supprimé !");
    } catch (err) {
      toast.error("Erreur lors de la suppression du groupe");
    }
  },

  subscribeToGroupMessages: () => {
    const socket = useAuthStore.getState().socket;
    socket.on("newGroupMessage", ({ groupId, message }) => {
      const { selectedUser, messages } = get();
      if (selectedUser?._id === groupId) {
        set({ messages: [...messages, message] });
      }
    });
  },

  unsubscribeFromGroupMessages: () => {
    const socket = useAuthStore.getState().socket;
    socket?.off("newGroupMessage");
  },
}));
