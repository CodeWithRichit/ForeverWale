import { createContext, useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { load, save } from '../lib/storage';
import { useToast } from './ToastContext';

// Accounts and login session.
// There is no server, so accounts live in the browser's localStorage ("fw-users").
//
// "Remember me" ticked     -> stay logged in after closing the browser (localStorage)
// "Remember me" not ticked -> logged out when the tab closes (sessionStorage)

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [users, setUsers] = useState(function () { return load('fw-users', []); });
  const [sessionEmail, setSessionEmail] = useState(function () {
    return localStorage.getItem('fw-session') || sessionStorage.getItem('fw-session');
  });

  // The logged-in user (or null for a visitor)
  const user = users.find(function (u) { return u.email === sessionEmail; }) || null;

  function addUser(newUser) {
    const next = [...users, newUser];
    save('fw-users', next);
    setUsers(next);
  }

  function changePassword(email, password) {
    const next = users.map(function (u) { return u.email === email ? { ...u, password: password } : u; });
    save('fw-users', next);
    setUsers(next);
  }

  // Find the account that matches an email or a mobile number
  function findUser(text, cleanMobile) {
    const id = text.trim().toLowerCase();
    return users.find(function (u) { return u.email === id || u.mobile === cleanMobile(id); });
  }

  function logIn(account, remember) {
    const place = remember ? localStorage : sessionStorage;
    place.setItem('fw-session', account.email);
    setSessionEmail(account.email);
  }

  function logOut() {
    localStorage.removeItem('fw-session');
    sessionStorage.removeItem('fw-session');
    setSessionEmail(null);
  }

  // Used before actions that need an account. If not logged in, show a message, send the
  // visitor to Sign In and bring them back to this page afterwards.
  function requireLogin(message) {
    if (user) return true;
    toast(message);
    sessionStorage.setItem('fw-return', location.pathname + location.search);
    setTimeout(function () { navigate('/signin'); }, 1400);
    return false;
  }

  const value = { user, users, addUser, changePassword, findUser, logIn, logOut, requireLogin };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
