import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import './Login.css';

// ตัวอย่าง verifyUser
const verifyUser = (username, password) => {
  if (username === "admin" && password === "1234") return { token: "admin_token", role: "admin" };
  if (username === "user" && password === "1234") return { token: "user_token", role: "user" };
  return null;
};

function Login({ setToken, setRole }) {
  const userRef = useRef(null);
  const passRef = useRef(null);
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = userRef.current.value.trim();
    const pass = passRef.current.value.trim();
    const userInfo = verifyUser(user, pass);

    userRef.current.value = '';
    passRef.current.value = '';

    if (!userInfo) {
      alert('❌ Wrong username or password');
      userRef.current.focus();
    } else {
      setToken(userInfo.token);
      setRole(userInfo.role);
      navigate('/home');
    }
  };

  return (
    <div className="login-container">
      <h2 className="text-center mb-3">Login</h2>
      <Form.Label>Username</Form.Label>
      <Form.Control
        type="text"
        placeholder="user"
        ref={userRef}
        style={{ textAlign: 'center', marginBottom: '10px' }}
      />
      <Form.Label>Password</Form.Label>
      <Form.Control
        type="password"
        placeholder="pass"
        ref={passRef}
        style={{ textAlign: 'center', marginBottom: '10px' }}
      />
      <button className="btn btn-success w-100" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;
