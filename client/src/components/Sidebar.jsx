import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const getInitials = (name) => {
    return name
      ? name.split(' ').map(n => n[0]).join('').toUpperCase()
      : '?';
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>Task Manager</h2>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
          Dashboard
        </NavLink>

<NavLink to="/projects">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-1.064H5.25c-.621 0-1.125.504-1.125 1.125v4.59M2.25 12a2.25 2.25 0 012.25-2.25H15A2.25 2.25 0 0119.5 12v.75a2.25 2.25 0 01-2.22 2.25H5.47a2.25 2.25 0 01-2.22-2.22V12z" />
          </svg>
          Projects
        </NavLink>

        {user?.role === 'admin' && (
          <NavLink to="/admin">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12.75h-9.75M3.75 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 18.75h7.5m-10.125 0a1.125 1.125 0 01-1.125-1.125V13.5a1.125 1.125 0 011.125-1.125m3.375 3h-2.25a2.25 2.25 0 00-2.25 2.25v5.625a2.25 2.25 0 01-2.25 2.25H3.75a2.25 2.25 0 01-2.25-2.25V13.5a2.25 2.25 0 012.25-2.25z" />
            </svg>
            Admin
          </NavLink>
        )}
      </nav>

      <div className="sidebar-user">
        <div className="info">
          <div className="avatar">{getInitials(user?.name)}</div>
          <div>
            <div className="name">{user?.name}</div>
            <div className="role">{user?.role}</div>
          </div>
        </div>
        <button className="btn-logout" onClick={logout}>
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
