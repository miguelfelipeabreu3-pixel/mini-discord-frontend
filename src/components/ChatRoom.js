import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Stack,
  Typography,
  Avatar,
  IconButton,
} from "@mui/material";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import CloseIcon from "@mui/icons-material/Close";
import Picker from "emoji-picker-react";

const ChatRoom = ({ messages, sendMessage }) => {
  const [msg, setMsg] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);

  const handleSend = () => {
    if (msg.trim() !== "") {
      sendMessage(msg);
      setMsg("");
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const onEmojiClick = (emojiData) => {
    setMsg((prev) => prev + emojiData.emoji);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Stack
      spacing={1}
      sx={{
        backgroundColor: "background.default",
        p: 1,
        borderRadius: 2,
        height: { xs: "70vh", md: "calc(100vh - 32px)" }, // altura menor no celular
        position: "relative",
      }}
    >
      {/* Mensagens */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
        }}
      >
        {messages.map((m, i) => (
          <Box
            key={i}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 2,
            }}
          >
            <Avatar
              src={m.user.avatar || undefined}
              alt={m.user.name}
              sx={{ width: { xs: 40, md: 50 }, height: { xs: 40, md: 50 } }}
            />
            <Box>
              <Typography variant="subtitle1">{m.user.name}</Typography>
              <Typography sx={{ fontSize: { xs: "0.9rem", md: "1.1rem" } }}>
                {m.text}
              </Typography>
            </Box>
          </Box>
        ))}
        <div ref={messagesEndRef} />
      </Box>

      {/* Input */}
      <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
        <TextField
          fullWidth
          placeholder="Digite sua mensagem..."
          multiline
          maxRows={4}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyPress={handleKeyPress}
          size="small"
        />
        <IconButton onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
          <EmojiEmotionsIcon fontSize="medium" />
        </IconButton>
        <Button variant="contained" color="primary" onClick={handleSend}>
          Enviar
        </Button>
      </Box>

      {/* Picker de emoji */}
      {showEmojiPicker && (
        <Box
          sx={{
            position: "absolute",
            bottom: 70,
            right: 10,
            zIndex: 1000,
            backgroundColor: "background.paper",
            border: "1px solid #555",
            borderRadius: 2,
            p: 1,
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
            <IconButton size="small" onClick={() => setShowEmojiPicker(false)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
          <Picker onEmojiClick={onEmojiClick} height={300} width={280} />
        </Box>
      )}
    </Stack>
  );
};

export default ChatRoom;
