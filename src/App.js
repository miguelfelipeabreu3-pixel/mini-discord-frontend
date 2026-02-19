import React, { useState } from "react";
import { Box, Stack } from "@mui/material";
import Profile from "./components/Profile";
import ChatRoom from "./components/ChatRoom";
import { io } from "socket.io-client";

// Conecte ao backend
const socket = io("http://localhost:3001");

function App() {
  const [user, setUser] = useState({ name: "", avatar: "" });
  const [messages, setMessages] = useState([]);

  socket.off("receive_message").on("receive_message", (message) => {
    setMessages((prev) => [...prev, message]);
  });

  const sendMessage = (text) => {
    if (!user.name) return;
    const message = { text, user };
    socket.emit("send_message", message);
    setMessages((prev) => [...prev, message]);
  };

  return (
    <Stack
      direction={{ xs: "column", md: "row" }} // coluna em celular, linha em desktop
      spacing={1}
      sx={{
        minHeight: "100vh",
        backgroundColor: "background.default",
        p: 1,
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", md: 300 }, // perfil ocupa largura total no celular
        }}
      >
        <Profile user={user} setUser={setUser} />
      </Box>
      <Box sx={{ flex: 1 }}>
        <ChatRoom messages={messages} sendMessage={sendMessage} />
      </Box>
    </Stack>
  );
}

export default App;
