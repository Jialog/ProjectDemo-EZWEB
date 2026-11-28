import React, { useEffect, useState } from 'react'
import {Addup, Intro_edit, Jumbotron_edit} from './Content_components'

const Personal_content_edit = (props) => {
  const handleDelete=(index)=>{
    const newItem = props.items.filter((_, i) => i !== index);
    props.setItems(newItem);

  }
  const handleUp=(index)=>{

    if(index!=0){
      const newList = [...props.items]; // Create a shallow copy of the list
    // Swap the element with the one above it
    [newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];
    props.setItems(newList); // Update the list state
    }
  }
  const handleDown=(index)=>{
    if(index<props.items.length-1){
      const newList = [...props.items]; // Create a shallow copy of the list
    // Swap the element with the one above it
    [newList[index + 1], newList[index]] = [newList[index], newList[index + 1]];
    props.setItems(newList); // Update the list state
    }
  }
  const getHighest = ()=>{

  }

  const handleAdd = (type)=>{
    switch(type){
      case 1:const newintro = [...props.items, {id:get_id(),type:type,s1:"",s2:"",s3:"",l1:""}];
      props.setItems(newintro);
      break;
      case 2: const newjumbotron = [...props.items, {id:Math.max(...props.items.map(item => item.id))+1,type:type,s1:"",l1:""}];
      props.setItems(newjumbotron);
      break;
      default:return;
    }
      
  }

  const get_id = ()=>{
    if(props.items.length === 0){
      return 0;
    }
    else{
      return Math.max(...props.items.map(item => item.id))+1;
    }
  }

  const handleModify = (newitem)=>{
    const newItems = props.items.map((item)=>
      item.id === newitem.id ? newitem:item
    )
    props.setItems(newItems)
  }

  const getComponent = (item) => {
    switch(item.type) {
      case 1:
        return <Intro_edit item = {item} handleModify = {handleModify}/>;
      case 2:
        return <Jumbotron_edit item={item} handleModify={handleModify}/>;
      default:
        <>111</>
        break;
    }
  }
  return (
    <div className='col-md-9'>
      {props.items ? (
        <>
        {props.items.map((item,index)=>(
          <div key={index}>
            <div className='bg-secondary d-flex justify-content-between'>
              <div>
                <span
                  className="material-symbols-outlined hover-red clickable p-1"
                  onClick={(e) => {
                    handleUp(index);
                  }}
                >
                expand_circle_up
                </span>
                <span
                  className="material-symbols-outlined hover-red clickable p-1"
                  onClick={(e) => {
                    handleDown(index);
                  }}
                >
                  expand_circle_down
                </span>
              </div>
              <span
                  className="material-symbols-outlined hover-red clickable p-1"
                  onClick={(e) => {
                    handleDelete(index);
                  }}
                >
                  close
              </span>
            </div>
            {getComponent(item,index)}
          </div>
          
        ))}
        <Addup  handleAdd={handleAdd}></Addup>
        </>
      )
      :
      (<></>)}
      
      
      
    </div>
  )
}

export default Personal_content_edit