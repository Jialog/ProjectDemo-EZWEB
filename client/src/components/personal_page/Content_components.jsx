import React, { useEffect, useState } from 'react'
import { ContextMenu, MenuItem, ContextMenuTrigger } from 'react-contextmenu';
const Intro_edit = (props) => {

    // const [s1,sets1] = useState(props.item.s1);
    // const [s2,sets2] = useState(props.item.s2);
    // const [s3,sets3] = useState(props.item.s3);
    // const [l1,setl1] = useState(props.item.l1);
    const handleModify =(part,newvalue) =>{
      var newItem = {id:props.item.id, type:1,s1:props.item.s1,s2:props.item.s2,s3:props.item.s3,l1:props.item.l1}
      // switch(part){
      //   case "s1":sets1(newvalue);break;
      //   case "s2":sets2(newvalue);break;
      //   case "s3":sets3(newvalue);break;
      //   case "l1":setl1(newvalue);break;
      //   default:console.log("none");
      // }
            switch(part){
        case "s1":newItem.s1 = newvalue;break;
        case "s2":newItem.s2 = newvalue;break;
        case "s3":newItem.s3 = newvalue;break;
        case "l1":newItem.l1 = newvalue;break;
        default:console.log("none");
      }
      props.handleModify(newItem);
      
    }
    
  return (
    <div className='row py-3 mx-1 border-bottom border-1' >
        <div className='col-sm-3'>
            <img src={ require('../../images/mock.jpg') } className="img-thumbnail" alt="Cinque Terre"/>
        </div>
        <div className='col-sm-9' key={props.key}>
            <input
              type="text"
              value={props.item.s1}
              onChange={(e)=>handleModify("s1",e.target.value)}
              className="input-text border-bottom"
              style={{border:"none"}}
              placeholder='名字'
            />
            <input
              type="text"
              value={props.item.s2}
              onChange={(e)=>{handleModify("s2",e.target.value)}}
              className="input-text border-bottom"
              style={{border:"none"}}
              placeholder='年龄'
            />
            <input
              type="text"
              value={props.item.s3}
              onChange={(e)=>{handleModify("s3",e.target.value)}}
              className="input-text border-bottom"
              style={{border:"none"}}
              placeholder='性别'
            />
            <textarea
              type="text"
              rows="5"
              value={props.item.l1}
              onChange={(e)=>{handleModify("l1",e.target.value)}}
              className="input-text border-bottom"
              style={{border:"none",width:"100%"}}
              placeholder='简介'
            />

        </div>
    </div>
  )
}
const Intro = (props) => {
  const [state,setState] = useState(false);

  useEffect(()=>{
    if(props.item.type==1){
      setState(true);
    }
  },[])

  
return (
  <>
  {state ? (<div className='row py-3 mx-1 border-bottom border-1' >
    <div className='col-sm-3'>
      <div style={{maxWidth:"250px",margin:"auto"}}>
        <img src={ require('../../images/mock.jpg') } className="img-thumbnail" alt="No image"/>
        </div>
    </div>
    <div className='col-sm-9 mt-3' key={props.key}>
      <h2 className='px-2'>
          {props.item.s1}
        </h2>
      <h3 className='px-2'>
          {props.item.s2}
        </h3>
      <h4 className='px-2'>
          {props.item.s3}
        </h4>
      <p className='px-2'>{props.item.l1}</p>

    </div>
</div>):(<></>)}
</>
  
)
}

const Jumbotron_edit = (props) => {

  // const [s1,sets1] = useState(props.item.s1);
  // const [s2,sets2] = useState(props.item.s2);
  // const [s3,sets3] = useState(props.item.s3);
  // const [l1,setl1] = useState(props.item.l1);
  const handleModify =(part,newvalue) =>{
    var newItem = {id:props.item.id, type:2,s1:props.item.s1,l1:props.item.l1}
    switch(part){
      case "s1":newItem.s1 = newvalue;break;
      case "l1":newItem.l1 = newvalue;break;
      default:console.log("none");
    }
    props.handleModify(newItem);
    
  }
  
return (
  <div className='p-5 bg-primary text-white' >
      
          <input
            type="text"
            value={props.item.s1}
            onChange={(e)=>handleModify("s1",e.target.value)}
            className="input-text border-bottom bg-primary p-3 m-3 text-light"
            style={{border:"none",width:"50%"}}
            placeholder='名字'
          />
          
          <textarea
            type="text"
            rows="5"
            value={props.item.l1}
            onChange={(e)=>{handleModify("l1",e.target.value)}}
            className="input-text border-bottom bg-primary p-3 m-3 text-light"
            style={{border:"none",width:"100%"}}
            placeholder='简介'
          />

      </div>
)
}

const Jumbotron = (props) => {
  const [state,setState] = useState(false);

  useEffect(()=>{
    if(props.item.type==2){
      setState(true);
    }
  },[])
  
return (
  <>
  {state ? (<div className='p-5 bg-primary text-white' >
      
    <h2 className='px-2'>
        {props.item.s1}
      </h2>
    <p className='px-2'>{props.item.l1}</p>

    </div>):(<></>)}
    </>
  
)
}



const Addup =(props)=>{
    const handleMenuClick = (e, data) => {
        props.handleAdd(data.type);
      };
    
      return (
        <div>
          <ContextMenuTrigger id="clickable_area">
            <div
              style={{
                height: '75px',
                backgroundColor: '#f0f0f0',
                textAlign: 'center',
                lineHeight: '75px'
              }}
            >
              右键以添加内容
            </div>
          </ContextMenuTrigger>
    
          <ContextMenu id="clickable_area" className='bg-white py-1 border rounded'>
            <MenuItem data={{ type:1 }} onClick={handleMenuClick} className='p-1 active-menu-option'>
              介绍
            </MenuItem>
            <MenuItem data={{ type:2 }} onClick={handleMenuClick} className='p-1 active-menu-option'>
              过渡
            </MenuItem>
            <MenuItem data={{ type:3 }} onClick={handleMenuClick} className='p-1 text-secondary inactive-menu-option'>
              图表
            </MenuItem>
            <MenuItem data={{ type:4 }} onClick={handleMenuClick} className='p-1 text-secondary inactive-menu-option'>
              内容
            </MenuItem>
          </ContextMenu>
        </div>
      );
}


export {Intro_edit,Addup,Intro,Jumbotron_edit ,Jumbotron}
