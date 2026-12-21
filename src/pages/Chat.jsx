import React from "react";
import ChatView from "../components/ChatView";
import ChatList from "../components/ChatList";
import { Box, Stack } from "@mui/material";

export default function Chat() {
  return (
    <div>
      <Stack direction="row" spacing={2} justifyContent="space-between">
        <Box sx={{ flex: 1 }}>
          <ChatList />
        </Box>
        <Box sx={{ flex: 3 }}>
          <ChatView />
        </Box>
      </Stack>
    </div>
  );
}
