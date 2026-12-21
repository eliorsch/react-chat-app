import {
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import React from "react";
import { Link } from "react-router";

export default function ChatList() {
  return (
    <List sx={{ bgcolor: "gray" }}>
      {chats.map((chat) => (
        <ChatListItem key={chat.id} chat={chat} />
      ))}
    </List>
  );
}

function ChatListItem({ chat }) {
  return (
    <ListItem>
      <ListItemButton component={Link} to={`/chat/${chat.id}`}>
        <ListItemAvatar>
          <Avatar src={chat.avatar} alt={chat.name}>
            {chat.name[0]}
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary={chat.name} secondary={chat.lastMessage} />
      </ListItemButton>
    </ListItem>
  );
}
const chats = [
  { id: 1, name: "Alice", lastMessage: "Hello!" },
  { id: 2, name: "Bob", lastMessage: "Hi there!" },
  { id: 3, name: "Charlie", lastMessage: "What's up?" },
];
