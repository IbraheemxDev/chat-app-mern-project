
import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.jsx";

import toast from "react-hot-toast";

export const ChatContext = createContext();


export const ChatProvider = ({ children }) => {
  // ✅ messages should ALWAYS be an array
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [unseenMessages, setUnseenMessages] = useState({});

  const { socket,authUser, axios } = useContext(AuthContext);

  // 🔹 Get all users
  const getUsers = async () => {
    try {
      const { data } = await axios.get("/api/messages/users");
      if (data.success) {
        setUsers(data.users);
        setUnseenMessages(data.unseenMessages || {});
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // 🔹 Get messages of selected user
  const getMessages = async (userId) => {
    try {
      const { data } = await axios.get(`/api/messages/${userId}`);
      if (data.success) {
        // ✅ ensure array
        // setMessages(Array.isArray(data.messages) ? data.messages : []); //bad me
        setMessages(data.messages); 
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // 🔹 Send message
// function to send message to selected user
const sendMessage = async (messageData) => {
  try {
    const { data } = await axios.post(`/api/messages/send/${selectedUser._id}`, messageData);
    
    if (data.success) {
      setMessages((prevMessages) => [...prevMessages, data.newMessage]);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.message);
  }
};


 // 🔹 Listen for incoming messages
// function to subscribe to messages for selected user
const subscribeToMessages = async () => {
  if (!socket) return;

  socket.on("newMessage", (newMessage) => {
    if (selectedUser && newMessage.senderId === selectedUser._id) {
      newMessage.seen = true;
      setMessages((prevMessages) => [...prevMessages, newMessage]);
      axios.put(`/api/messages/mark/${newMessage._id}`);
    } else {
      setUnseenMessages((prevUnseenMessages) => ({
        ...prevUnseenMessages,
        [newMessage.senderId]: prevUnseenMessages[newMessage.senderId] 
          ? prevUnseenMessages[newMessage.senderId] + 1 
          : 1
      }));
    }
  });
};


  // 🔹 Cleanup socket
  const unsubscribeFromMessages = () => {
    if (socket) socket.off("newMessage");
  };

  useEffect(() => {
    subscribeToMessages();
    return () => unsubscribeFromMessages();
  }, [socket, selectedUser]);

  const value = {
    messages,
    users,
    selectedUser,
    getUsers,
    getMessages,
    sendMessage,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
