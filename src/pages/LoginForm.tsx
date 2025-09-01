import React, { useState } from 'react';
import { TextInput, PasswordInput, Button, Box, Title } from '@mantine/core';

interface LoginFormProps {
  onSubmit: (email: string, password: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSubmit(email, password);
  };

  return (
    <Box sx={{ maxWidth: 400 }} mx="auto">
      <Title order={2} mb="md" align="center">
        Login
      </Title>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <TextInput
          //required
          label="Username"
          placeholder="username"
          value={email}
          onChange={(event) => setEmail(event.currentTarget.value)}
          mb="sm"
          
        />
        <PasswordInput
          //required
          label="Password"
          placeholder="Your password"
          value={password}
          onChange={(event) => setPassword(event.currentTarget.value)}
          mb="md"
        />
        <Button fullWidth onClick={(e) => handleSubmit(e)}>
          Sign In
        </Button>
      </div>
    </Box>
  );
};

export default LoginForm;
