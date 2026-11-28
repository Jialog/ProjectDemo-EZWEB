import React, { useEffect, useState } from 'react'
import Big_nav from './Big_nav'
import Personal_content from './Personal_content';
import { useNavigate, useParams } from 'react-router-dom';
import { Footer_default } from './Footer_component';
const Page_layout = (props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const idList = ['1', '2', '3', '4'];
  const navigate = useNavigate();
  //data
  const {id} = useParams()
  const [navItems, setNavItems] = useState([
    "主页","关于我们"
  ]);
  const [data,setData] = useState([[{id:0,type:1,s1:"QSCASE",s2:"轻松建站",s3:"最简单的建站工具",l1:"在QSCASE，只需几步就可以创造专属于您的网站"},{id:1,type:2,s1:"只需要三步就能拥有自己的网站！",l1:"第一步：进入主页，点击编辑。"}],[]]);

  useEffect(()=>{
    if (id === undefined){
      navigate('/personal_page/' +id + '/NOT_FOUND');
    }
    else if(idList.indexOf(id)===-1){
      navigate('/personal_page/' +id + '/NOT_FOUND');
    }
  },[])

  return (
    <><Big_nav setActiveIndex = {setActiveIndex} activeIndex = {activeIndex} navItems = {navItems}/>
    <div className='container border-start border-end border-3'style={{minHeight:"900px"}}>
      <div className="pb-3">
          <Personal_content activeIndex = {activeIndex} items={data[activeIndex]}/>
      </div>
    </div>
    <Footer_default/>
    </>
  )
}

export default Page_layout
