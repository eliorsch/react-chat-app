import { Button, Input } from '@mui/material'
import React from 'react'

export default function Login() {
  return (
    <div>
        <h1>Login</h1>
        <form>
            <Input type="email" placeholder="Username" />
            <Input type="password" placeholder="Password" />
            <Button>login</Button>
        </form>
    </div>
  )
}
