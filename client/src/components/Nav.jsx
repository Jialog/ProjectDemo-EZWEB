import React from 'react'
import { Link, Outlet } from 'react-router-dom';

const Nav = (props) => {
    const handleLogout = (e)=>{
        props.setuser(null);
        console.log("logout")
    }
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
      <div className="container">
        {/* Logo or Brand */}
        <Link className="navbar-brand text-primary" to="/">QSCASE</Link>

        {/* Toggle button for mobile */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Left links */}
            <li className="nav-item">
              <Link className="nav-link text-primary" to="/">主页</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-primary" to="/search">搜索</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-primary" to="/about">关于我们</Link>
            </li>
          </ul>
          {/* Right links */}
          {props.user ? 
          (<>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
                <Link className="nav-link text-primary" to="/user">{props.user}</Link>
            </li>
            <li className="nav-item">
                <a className="nav-link text-primary" onClick={handleLogout}>登出</a>
            </li>
            </ul>
            
            </>)
          :
          (<ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link text-primary" to="/user/login">登录</Link>
            </li>
          </ul>)}
          
        </div>
      </div>
    </nav>

    <Outlet/>
    <Footer/>
    </>
  )
}

const Footer = () =>{
    return (
        <footer className="bg-light py-4 border-top border-primary border-3 footer">
          <div className="container">
            <div className="row">
              <div className="col-md-4">
                <h5>相关链接</h5>
                <ul className="list-unstyled">
                  <li><a className='nav-link text-secondary' href='/'>主页</a></li>
                  <li><a className='nav-link text-secondary' href="/search">搜索</a></li>
                  <li><a className='nav-link text-secondary' href="/about">关于QSCASE</a></li>
                </ul>
              </div>
              <div className="col-md-4">
                <h5>海博菲斯-QSCASE</h5>
                <p>CopyRight © 2024 海博菲斯 版权所有</p>
                <img src='f2.jfif' style={{width:50+"%"}}/>
                <p>京ICP备案2023002320号</p>
              </div>
              <div className="col-md-4">
                <h5>联系电话</h5>
                <p>客服电话: 1-800-123-4567</p>
                <p>QQ: <a href="#">QSCASE</a></p>
                <p>地址: 北京市海淀区阜石路甲66号</p>
              </div>
            </div>
          </div>
        </footer>
      );
}



export default Nav
