import React from 'react'
import { useParams } from 'react-router'

export default function ChatView() {
    const { id } = useParams();
    if (!id) {
        return <div><h3>Please select a chat</h3></div>;
    }
  return (
    <div>
        <h3>Chat View</h3>
        <p>Chat ID: {id}</p>
    </div>
  )
}
