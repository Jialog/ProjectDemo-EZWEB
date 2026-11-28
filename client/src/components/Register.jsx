import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom';
const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [Cpassword, setCPassword] = useState('');
  
    const handleRegister = () => {
      console.log('Registering with email:', email, 'and password:', password);
    };
  
    return (
      <div className="container">
        <div className="row justify-content-center my-5">
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title text-center mb-4">Register</h3>
                <form>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">电话</label>
                    <input type="email" className="form-control" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">密码</label>
                    <input type="password" className="form-control" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">确认密码</label>
                    <input type="password" className="form-control" id="password" value={Cpassword} onChange={(e) => setCPassword(e.target.value)} />
                  </div>
                  <button type="button" className="btn btn-primary mb-3" onClick={handleRegister}>注册</button>
                  <div className="text-center">
                    <p>已经有账户了? <Link to="/user/login">登录</Link></p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default Register
