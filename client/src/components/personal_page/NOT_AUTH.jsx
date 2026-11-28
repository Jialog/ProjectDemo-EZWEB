import React from 'react'
import { Link, useParams } from 'react-router-dom'

const NOT_AUTH = () => {
    const {id} = useParams()
    return (
      <div className='container border-start border-end border-3'style={{minHeight:"600px"}}>
        <div className='container mt-4' >
        <h1 className='text-center'>404 Not Found!</h1>
        <h1 className='text-center'>没有找到对应网站,id:{id}</h1>
        <h2 className='text-center'>（也许是代码出错，也许是因为用户停止了部署）</h2>
        <div className='mt-3 d-flex justify-content-center'><Link className='bg-primary border border-1 text-light rounded p-3' to='/' style={{textDecoration:"none"}}>返回首页</Link></div>
        
        </div>
      </div>
    )
}

export default NOT_AUTH
