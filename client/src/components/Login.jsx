
import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const Login = (props) => {
    const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(()=>{
    if (props.user){
        navigate('/');
    }
  },[])
  const handleLogin = () => {
    props.setuser(email)
    navigate('/user')
  };

  const handleForgotPassword = () => {
    console.log('Forgot password clicked');
  };

  const handleGoogleLogin = () => {
    console.log('Logging in with Google');
  };

  const handleFacebookLogin = () => {
    console.log('Logging in with Facebook');
  };

  const handleRegister = () => {
    // Perform registration logic (omitted for now)
    navigate('/user/register');
  };
  return (
    <div className="container">
      <div className="row justify-content-center my-5">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h3 className="card-title text-center mb-4">登录</h3>
              <form>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">用户名</label>
                  <input type="email" className="form-control" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">密码</label>
                  <input type="password" className="form-control" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" className="btn btn-link mb-3" onClick={handleForgotPassword}>忘记密码</button>
                </div>
                
                <button type="button" className="btn btn-primary mb-3 " onClick={handleLogin}>登录</button>
                <button type="button" className="btn btn-link mb-3 ms-3" onClick={handleRegister}>注册账户</button>
                
                <div className="mb-3 text-center">
                  <p>登录方式:</p>
                  <button type="button" className="btn btn-outline-danger me-2" onClick={handleGoogleLogin}>Google</button>
                  <button type="button" className="btn btn-outline-primary" onClick={handleFacebookLogin}>Facebook</button>
                </div>
                <div className="text-center">
                  
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
