import React, { useEffect, useState } from 'react'
import Big_nav from './Big_nav'
import Personal_content from './Personal_content';
import { useNavigate, useParams } from 'react-router-dom';
const Preview = (props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const {id} = useParams()
  const [stat, setStat] = useState(true);
  const navigate = useNavigate();

  //REMOVE LATER
  const idList = ['1', '2', '3'];

  //DATA needed
  const [navItems, setNavItems] = useState([
    "主页","关于"
  ]);
  const [data,setData] = useState([[{id:0,type:1,s1:"something",s2:"",s3:"",l1:"something"},{id:1,type:2,s1:"something2",l1:"something2"}],[]]);

  const check_user_auth=()=>{
    console.log(id);
    return (idList.indexOf(id)===-1)||(id===undefined) 
  }

  useEffect(()=>{
    if (check_user_auth()){
        navigate("/preview/"+id+"/NOT_AUTH")
    }
  },[])

  return (
    <><Big_nav setActiveIndex = {setActiveIndex} activeIndex = {activeIndex} navItems = {navItems}/>
    <div className='container border-start border-end border-3'style={{minHeight:"600px"}}>
      {stat ? (
        <div className="row pb-3">
            <Personal_content activeIndex = {activeIndex} items={data[activeIndex]}/>
        </div>
    ):(
    <div className='container' >
      <h1 className='text-center'>404 Not Found!</h1>
      <h1 className='text-center'>没有找到对应档案</h1>
      <h2 className='text-center'>（也许是代码出错，也许是用户隐藏了档案）</h2>
      <a href='/'>返回首页</a>
      </div>
    )}
      
      
      
    </div>
    </>
  )
}

export default Preview
