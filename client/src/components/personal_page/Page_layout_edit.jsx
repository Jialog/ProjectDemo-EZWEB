import React, { useEffect, useState } from 'react'
import Big_nav from './Big_nav'
import Personal_content from './Personal_content';
import { Link, useParams } from 'react-router-dom';
import Big_nav_edit from './Big_nav_edit';
import Personal_content_edit from './Personal_content_edit';
const Page_layout_edit = (props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageIndex,setPageIndex] = useState(-1);
  const {id} = useParams()
  const [stat, setStat] = useState(true);
  const mockuserlist = ['1','2','3'] ; 
  
  const [navItems, setNavItems] = useState([
    { title: '主页', isEditing: false },
    { title: '关于', isEditing: false }
  ]);

  const [data,setData] = useState([[{id:0,type:1,s1:"something",s2:"",s3:"",l1:""},{id:1,type:2,s1:"something2",l1:"something2"}],[]]);
  useEffect(()=>{
    //find mock user list and check
    if (id === undefined){
          setStat(false);
    }
    else if(mockuserlist.indexOf(id)===-1){
        setStat(false)
        
        console.log("id")
      }
    else{
      setPageIndex(id);
    }
  },[])

  const handleNew = (newItem)=>{
    const newItems = data.map((item, i) =>
      i === activeIndex ? newItem : item
    );
    setData(newItems);
  }


  const handleSubmit = () =>{

  }



  return (
    <div className='container border-start border-end border-3'style={{minHeight:"600px"}}>
      {pageIndex === -1 ? <></>:<><div className=' bg-light text-secondary p-2 d-flex justify-content-between'>
        id:{pageIndex} 
        <div>
          <span className='text-center p-1 text-light save-button-big border border-2' style={{cursor:"pointer"}} onClick={handleSubmit}>
          保存
          </span>
          <Link className='text-center p-1 text-light save-button-big border border-2' style={{cursor:"pointer", textDecoration:"none"}} to={'/preview/'+id}>
          预览
          </Link>
        </div>
        
      
      </div></>}
      {stat ? (
        <div className="row pb-3">
      <Big_nav_edit setActiveIndex = {setActiveIndex} activeIndex = {activeIndex} navItems={navItems} setNavItems={setNavItems} data = {data} setData={setData}/>
      <Personal_content_edit items={data[activeIndex]} setItems = {handleNew} handleSubmit = {handleSubmit}/>
      </div>
    ):(
    <div className='container' >
      <h1 className='text-center'>404 Not Found!</h1>
      <h1 className='text-center'>没有找到对应档案</h1>
      <h2 className='text-center'>（也许是代码出错，也许是用户隐藏了档案）</h2>
      <a href='/user'>返回用户</a>
      </div>
    )}
      
      
      
    </div>
  )
}

export default Page_layout_edit