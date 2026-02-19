import React from "react";
import { Box, TextField, Avatar, Typography, Stack } from "@mui/material";

const Profile = ({ user, setUser }) => {
  return (
    <Stack
      spacing={2}
      sx={{
        backgroundColor: "background.paper",
        p: 2,
        borderRadius: 2,
      }}
    >
      <Avatar
        src={user.avatar || undefined}
        alt={user.name || "Usuário"}
        sx={{ width: { xs: 60, md: 80 }, height: { xs: 60, md: 80 }, mx: "auto" }}
      />
      <Typography variant="h6" align="center">
        {user.name || "Nome do Usuário"}
      </Typography>

      <TextField
        label="Nome"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
        fullWidth
        size="small"
      />
      <TextField
        label="URL da Foto"
        value={user.avatar}
        onChange={(e) => setUser({ ...user, avatar: e.target.value })}
        fullWidth
        size="small"
      />
    </Stack>
  );
};

export default Profile;
