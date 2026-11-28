import React from 'react'
import  { useEffect, useState } from 'react';
const Big_nav_edit = (props) => {




  const handleEdit = (index) => {
    const newNavItems = props.navItems.map((item, i) =>
      i === index ? { ...item, isEditing: true } : item
    );
    props.setNavItems(newNavItems);
  };

  const handleDone = (index) => {
    const newNavItems = props.navItems.map((item, i) =>
      i === index ? { ...item, isEditing: false } : item
    );
    props.setNavItems(newNavItems);
  };

  const handleTitleChange = (index, newTitle) => {
    const newNavItems = props.navItems.map((item, i) =>
      i === index ? { ...item, title: newTitle } : item
    );
    props.setNavItems(newNavItems);
  };

  const handleDelete = (index) => {
    const newNavItems = props.navItems.filter((_, i) => i !== index);
    props.setNavItems(newNavItems);
    const newData = props.data.filter((_, i) => i !== index);
    props.setData(newData);
    // Adjust the active index if necessary
    if (props.activeIndex === index) {
      props.setActiveIndex(0); // Reset to the first item if the active item is deleted
    } else if (props.activeIndex > index) {
      props.setActiveIndex(props.activeIndex - 1); // Adjust the active index if an item before it is deleted
    }

  };

  const handleAdd = () => {
    const newNavItems = [...props.navItems, { title: '新分页', isEditing: true }];
    const newData = [...props.data, []];
    props.setNavItems(newNavItems);
    props.setActiveIndex(newNavItems.length - 1); // Set the new item as the active one
    props.setData(newData);
  };

  const handleUp=(index)=>{
    if(index!=0){
      const newNavItems = [...props.navItems]; // Create a shallow copy of the list
    // Swap the element with the one above it
    const newData = [...props.data];
    [newNavItems[index - 1], newNavItems[index]] = [newNavItems[index], newNavItems[index - 1]];
    [newData[index - 1], newData[index]] = [newData[index], newData[index - 1]];
    props.setNavItems(newNavItems); // Update the list state
    props.setData(newData);
    }
  }

  const handleDown=(index)=>{
    if(index<props.navItems.length-1){
      const newNavItems = [...props.navItems]; // Create a shallow copy of the list
    // Swap the element with the one above it
    const newData = [...props.data];
    [newNavItems[index + 1], newNavItems[index]] = [newNavItems[index], newNavItems[index + 1]];
    [newData[index + 1], newData[index]] = [newData[index], newData[index + 1]];
    props.setNavItems(newNavItems); // Update the list state
    props.setData(newData);
    }
  }

  return (
    <div className='col-md-3 '>
    <div className="d-flex flex-column bg-light vh-100 border border-4" >
      {props.navItems.map((item, index) => (
        <div
          key={index}
          className={`shadow rounded m-1 d-flex ${index === props.activeIndex ? 'active-nav-block' : 'nav-block'}`}
          onClick={() => props.setActiveIndex(index)}
          style={{ cursor: 'pointer' }}
        >
            {item.isEditing ? <input
              type="text"
              value={item.title}
              onChange={(e) => handleTitleChange(index, e.target.value)}
              className="form-control"
            />
            :
            <div className='text-center p-3 flex-fill'>{item.title}</div>}
            
            <div className='d-flex flex-column' style={{height:"100%"}}>
            <span
              className="material-symbols-outlined hover-green px-2 pt-1 rounded"
              onClick={(e) => {
                handleUp(index);
              }}
            >
              keyboard_arrow_up
            </span>
            <span
              className="material-symbols-outlined hover-green px-2 pb-1 rounded"
              onClick={(e) => {
                handleDown(index);
              }}
            >
              keyboard_arrow_down
            </span>
            </div>

            {item.isEditing ?<span
              className="material-symbols-outlined hover-green py-3 px-2 rounded"
              onClick={(e) => {
                e.stopPropagation();
                handleDone(index);
              }}
            >
              Done
            </span>
            :
            <span class="material-symbols-outlined hover-green py-3 px-2 rounded" 
            onClick={(e) => {
                e.stopPropagation();
                handleEdit(index);
              }}>
            edit
            </span>
            }

            



          <span class="material-symbols-outlined hover-red py-3 px-2 rounded" 
          onClick={(e) => {
                e.stopPropagation();
                handleDelete(index);
              }}>
            cancel
            </span>
        </div>
      ))}
      <div className="p-3 text-center m-1 bg-light add-button" style={{ cursor: 'pointer',background:"#ff000000" }} onClick={handleAdd}><span className="material-symbols-outlined text-center" >
                add_circle
            </span></div>
    </div>
    </div>
  );
}

export default Big_nav_edit