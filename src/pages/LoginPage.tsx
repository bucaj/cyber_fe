import { MantineProvider } from '@mantine/core';
import LoginForm from './LoginForm';
import fetchWithAuth from '../utils/fetchWithAuth';
import { useNavigate } from 'react-router-dom';
interface IUser {
    id: string;
    role: string;
    username: string;
}
interface IRes {
    token: string;
    user: IUser;
}

const LoginPage = () => {
    const navigate = useNavigate();
    const handleLogin = (username: string, password: string) => {
        try {
            fetchWithAuth<{ message: string }>('/api/Auth/login', {
                method: 'POST',
                body: JSON.stringify({ username, password })
            }).then((res: IRes) => {
                if (res.token) {
                    localStorage.setItem('token', res.token); // 🔐 Save token
                    if (res?.user?.role) {
                        navigate('/tasks'); // 🚀 Redirect to protected route  
                    }
                    else navigate('/login')
                }
            });
        } catch (err) {
            console.error('Fetch failed:', err);
        }
    };

    return (
        <div style={{ width: '100vw', height: '100vh' }}>
            <MantineProvider>
                <LoginForm onSubmit={handleLogin} />
            </MantineProvider>
        </div>
    );
};

export default LoginPage;