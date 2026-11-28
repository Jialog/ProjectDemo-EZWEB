import React from 'react'

const Footer_default = () => {
  return (
    <div className='bg-light border-top border border-1 p-2 footer'>
    <div className='container'>
        <div className='row'>
        <div className='col-sm-8'>
            <div className='p-1'>
             该网站由QSCASE赞助，用户：制作。违法必究。
            </div>
            
        </div>
        <div className='col-sm-4'>
            <div className='d-flex justify-content-end'>
                <span className='rounded bg-warning text-center text-light p-1' style={{cursor:"pointer"}}>
                举报
                </span>
            </div>
            
        </div>
        </div>
        
    </div>
    </div>
  )
}

export {Footer_default}
