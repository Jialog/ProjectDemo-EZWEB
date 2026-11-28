import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from './components/Nav';
import { useState } from 'react';
import Content from './components/Content';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './components/Login';
import Register from './components/Register';
import Search from './components/Search';
import UserInterface from './components/UserInterface';
import Page_layout from './components/personal_page/Page_layout';
import Page_layout_edit from './components/personal_page/Page_layout_edit';
import Preview from './components/personal_page/Preview';
import NOT_FOUND from './components/personal_page/NOT_FOUND';
import NOT_AUTH from './components/personal_page/NOT_AUTH';
function App() {
  const [user,setuser] = useState(null)
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/preview" >
          <Route path=':id' element={<><Preview/></>}/>

        </Route>
        <Route path='/personal_page' >
          <Route path=':id' element={<><Page_layout/></>}/>
        </Route>
        <Route path="/" element={<><Nav user = {user} setuser = {setuser}/></>}>
          <Route path="/"element={<Content />}/>
          <Route path="user" >
            <Route path="" element={<UserInterface user={user}/>}/>
            <Route path="login" element={<Login user={user} setuser = {setuser}/>}/>
            <Route path="register" element={<Register/>}/>
            <Route path="edit" >
            <Route path='' element={<><Page_layout_edit user={user}/></>}/>
              <Route path=':id' element={<><Page_layout_edit/></>}/>
            </Route>
          </Route>
          <Route path="search" element={<><Search/></>}/>
          <Route path="about" element={<><Search/></>}/>
          <Route path='personal_page' >
            <Route path=':id/NOT_fOUND' element={<><NOT_FOUND /></>}/>
          </Route>
          <Route path="/preview" >
          <Route path=':id/NOT_AUTH' element={<><NOT_AUTH/></>}/>
        </Route>
        </Route>
       
      </Routes>
    </BrowserRouter>
  );
}

export default App;
