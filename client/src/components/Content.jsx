import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
const Content = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = () => {
      // Perform search logic (omitted for now)
      if(searchQuery!==''){
        if(/^\d+$/.test(searchQuery)){
          navigate('/personal_page/' + searchQuery)
        }
      }
      console.log('Searching for:', searchQuery);
      console.log('Searching for:', searchQuery);
    };
  return (
    <div className='container border-start border-end border-3'>
        <div class="p-5 bg-primary text-white">
            <h1 className="ps-5">QSCASE-轻松建站</h1>
            <p class="fs-5 ps-5 lh-base">
              在这里，只需要几分钟就可以获得您自己的网站。<br/>
                不论是用于企业推广，企业门户，个人信息，QSCASE提供最简单最实惠的建站策略，以帮助客户达成目标。
                
            </p>
        </div>
        <div class="p-2 bg-secondary text-white">
        <div className="input-group p-3 rounded">
                  <input type="text" className="form-control" placeholder="搜索网站" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  <button className="btn btn-primary" type="button" onClick={handleSearch}>输入网站代码</button>
                </div>
        </div>
        <div class="p-2 text-black">
        <div className="text-center p-2">
          <Link to="/user/register" className="btn btn-primary me-3">注册</Link>
                |
          <Link to="/user/login" className="btn btn-outline-primary ms-3">登录</Link>
        </div>
      </div>
        <div className="row justify-content-center mb-4">
        <div className="col-md-4 ">
          <div className="card border-primary border-3 shadow rounded">
            <span class="material-symbols-outlined text-center" style={{fontSize:200+"px"}}>
                web
            </span>
            <h5 className="card-title bg-primary text-white p-3">简单制作</h5>
            <div className="card-body p-3">
              
              <p className="card-text">内置模块，无须懂代码，只需要创造力就可以制作属于您自己的网站。</p>
            </div>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="card border-primary border-3 shadow rounded">
          <span class="material-symbols-outlined text-center" style={{fontSize:200+"px"}}>
                dataset
            </span>            
            <h5 className="card-title bg-primary text-white p-3">生成式网站</h5>
            <div className="card-body p-3">
              <p className="card-text">无需服务器，一键部署。用于推广，通知，树立门户，为企业形象添砖加瓦。</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-primary border-3 shadow rounded">
          <span class="material-symbols-outlined text-center" style={{fontSize:200+"px"}}>
                outdoor_garden
            </span>            
            <h5 className="card-title bg-primary text-white p-3">高自由度</h5>
            <div className="card-body p-3">
              <p className="card-text">支持自定义模块，支持后端开发人员监控网站，让你随时随地改变网站信息。</p>
            </div>
          </div>
        </div>
      </div>
      


      <div className='bg-primary text-light'>
        <div className='p-5' style={{maxWidth:"80%"}}>
          <h1 className='p-5 rounded-5 bg-light text-primary shadow'>只需要三步就能拥有自己的网站！</h1>
        </div>

        <div className='p-5 d-flex justify-content-between'>
          <img src={ require('../images/step1.PNG') } className="img-thumbnail" alt="No image" style={{maxWidth:"50%"}}/>
          <div>
          <h3 className='p-5 rounded-5 bg-light text-primary mt-4  shadow'>第一步：进入主页，点击编辑</h3>
          </div>
        </div>

        <div className='p-5 d-flex justify-content-between'>
          <div><h3 className='p-5 rounded-5 bg-light text-primary mt-4  shadow'>第二步：插入模块，编辑模块</h3></div>
        <img src={ require('../images/step2.PNG') } className="img-thumbnail" alt="No image" style={{maxWidth:"50%"}}/>
        </div>

        <div className='p-5 d-flex justify-content-between'>
        <img src={ require('../images/step3.PNG') } className="img-thumbnail" alt="No image" style={{maxWidth:"50%"}}/>
        <div >
          <h3 className='p-5 rounded-5 bg-light text-primary mt-4  shadow'>第三步：保存网站，一键部署</h3>
        </div>
        </div>
        <div className='pb-5 d-flex justify-content-center'>
        <div >
          <h3 className='p-5 rounded-5 bg-light text-primary mt-4 shadow start-block' style={{cursor:"pointer"}}>点击开始建站</h3>
        </div>
        </div>
        
      </div>
      <Table/>
      <div class="p-2 text-black">
        <div className="text-center p-2">
          <Link to="/user/register" className="btn btn-primary me-3">注册</Link>
                |
          <Link to="/user/login" className="btn btn-outline-primary ms-3">登录</Link>
        </div>
      </div>
    </div>
    
  )
}

const Table = () =>{
    const [tableData, setTableData] = useState([]);

  useEffect(() => {
    // Fetch table data when the component mounts
    getTableData();
  }, []);

  const getTableData = () => {
    // Simulated API call to fetch table data
    // Replace this with your actual API call
    const fakeTableData = [
      { projectName: 'Project 1', creator: 'Creator 1', liked: 100 },
      { projectName: 'Project 2', creator: 'Creator 2', liked: 95 },
      { projectName: 'Project 3', creator: 'Creator 3', liked: 90 },
      { projectName: 'Project 4', creator: 'Creator 4', liked: 85 },
      { projectName: 'Project 5', creator: 'Creator 5', liked: 80 },
      { projectName: 'Project 6', creator: 'Creator 6', liked: 75 },
      { projectName: 'Project 7', creator: 'Creator 7', liked: 70 },
      { projectName: 'Project 8', creator: 'Creator 8', liked: 65 },
      { projectName: 'Project 9', creator: 'Creator 9', liked: 60 },
      { projectName: 'Project 10', creator: 'Creator 10', liked: 55 },
    ];

    setTableData(fakeTableData);
  };

  return (
    <div className="container">
      <div className="row justify-content-center mt-4">

          <h3 className=" bg-primary text-white p-3">案例网站</h3>
          <div className='border border-2 border-primary rounded '>
          <table className="table table-hover ">
            <thead>
              <tr>
                <th scope="col">网站名称</th>
                <th scope="col">作者</th>
                <th scope="col">浏览量</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((project, index) => (
                <tr key={index}>
                  <td><Link to="/personal_page/1">{project.projectName}</Link></td>
                  <td>{project.creator}</td>
                  <td>{project.liked}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>

    </div>
  );
}



export default Content
