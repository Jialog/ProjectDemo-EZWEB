
import React, { useEffect, useState } from 'react';
import {  useNavigate } from 'react-router-dom';

const UserInterface = (props) => {
    const [userInfo, setUserInfo] = useState({});
    const [projects, setProjects] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [projectsPerPage] = useState(5);
    const navigate = useNavigate();
  
    useEffect(() => {
      if(!props.user) {
        navigate('/user/login');
      }
      loadInfo(props.user);
    }, []);
    useEffect(() => {
        if(!props.user) {
          navigate('/user/login');
        }
      }, [props.user]);

    const handlePreview = (id)=>{
      navigate('/preview/'+id);
    }
    const handleEdit = (id)=>{
      navigate('/user/edit/'+id);
    }
  
    const loadInfo = (user) => {
      // Simulated API call to fetch user info and projects
      // Replace this with your actual API call
      const fakeUserInfo = {
        username: user,
        // Other user info...
      };
      const fakeProjects = [
        { projectName: '1', uploadDate: '2024-04-25', views: 100, displayStatus: '已发布' },
        { projectName: '2', uploadDate: '2024-04-26', views: 150, displayStatus: '审核中' },
        { projectName: '3', uploadDate: '2024-04-27', views: 200, displayStatus: '已关闭' },
        { projectName: '4', uploadDate: '2024-04-28', views: 80, displayStatus: '已关闭' }
        // Additional projects...
      ];
  
      setUserInfo(fakeUserInfo);
      setProjects(fakeProjects);
    };
  
    // Get current projects
    const indexOfLastProject = currentPage * projectsPerPage;
    const indexOfFirstProject = indexOfLastProject - projectsPerPage;
    const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject);
  
    // Change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
  
    return (
      <div className="container pt-3 border-start border-end border-3 bg-light">
        <h1 className='p-3'>欢迎回来，{userInfo.username}</h1>
        <button className="btn btn-primary mb-1">上传作品</button>
        <table className="table border border-2">
          <thead >
            <tr className='bg-primary text-white'>
              <th scope="col">网站代码</th>
              <th scope="col">上次修改</th>
              <th scope="col">浏览次数</th>
              <th scope="col">作品状态</th>
              <th scope="col">操作</th>
            </tr>
          </thead>
          <tbody>
            {currentProjects.map((project, index) => (
              <tr key={index}>
                <td>{project.projectName}</td>
                <td>{project.uploadDate}</td>
                <td>{project.views}</td>
                <td>{project.displayStatus}</td>
                <td>
                  <button className="btn btn-success">{project.displayStatus === '已发布' ? '停止部署' : '部署网站'}</button>
                  <button className="btn btn-success ms-1" onClick={(e) => handleEdit(project.projectName)}>编辑</button>
                  <button className="btn btn-primary ms-1" onClick={(e) => handlePreview(project.projectName)}>预览</button>
                  <button className="btn btn-warning ms-1">签到</button>
                  <button className="btn btn-danger ms-1">删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Pagination */}
        <nav>
          <ul className="pagination">
            {Array.from({ length: Math.ceil(projects.length / projectsPerPage) }, (_, index) => (
              <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                <button className="page-link" onClick={() => paginate(index + 1)}>{index + 1}</button>
              </li>
            ))}
          </ul>
        </nav>
        <div>&nbsp;</div>
      </div>
    );
}

export default UserInterface
