import React from 'react'
import { Intro, Jumbotron } from './Content_components';

const Personal_content = (props) => {

  const getComponent = (item) => {
    switch(item.type) {
      case 1:
        return <Intro item = {item}/>;
      case 2:
        return <Jumbotron item = {item}/>
      
      default:
        <>111</>
        break;
    }
  }
  return (
    <div >
      {props.items.map((item,index)=>(
        <div key={item.id}>
          {getComponent(item,index)}
        </div>
      ))}

      
    </div>
  )
}

export default Personal_content
