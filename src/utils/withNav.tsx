import { MantineProvider } from '@mantine/core';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getUserRole } from './auth';

const tabStyle = {
  padding: '10px 20px',
  cursor: 'pointer',
  borderBottom: '2px solid transparent',
  textDecoration: 'none',
  color: 'black',
  marginRight: 10,
};

const activeTabStyle = {
  ...tabStyle,
  borderBottom: '2px solid blue',
  fontWeight: 'bold',
};

const tabsContainer = {
  display: 'flex',
  borderBottom: '1px solid #ccc',
  marginBottom: 20,
};

function CustomNavLink({ to, label }: { [key: string]: string}) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} style={isActive ? activeTabStyle : tabStyle}>
      {label}
    </Link>
  );
}

function withLayout(WrappedComponent) {
  return function LayoutWrapper(props) {
    const navigate = useNavigate();

    const handleLogout = () => {
      localStorage.removeItem('token');
      navigate('/login');
    };

    return (
      <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
        <MantineProvider>
        <nav style={tabsContainer}>
          <CustomNavLink to="/tasks" label="Tasks" />
          <CustomNavLink to={getUserRole() === 'admin' ? '/admin' : "/user"} label="Profile" />
          <button onClick={handleLogout} style={{ marginLeft: 'auto', padding: '8px 16px' }}>
            Logout
          </button>
        </nav>

        <div style={{ margin: '10px'}}>
          <WrappedComponent {...props} />
        </div>
        </MantineProvider>
      </div>
    );
  };
}

export default withLayout;