import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Search = () => {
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
    };
  
    return (
      <div className="container" style={{minHeight:"calc("+100+"vh - "+100+"px"}}>
        <div className="row justify-content-center my-5">
          <div className="col-md-8">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title text-center mb-4">搜索档案代码</h3>
                <div className="input-group mb-3">
                  <input type="text" className="form-control" placeholder="输入作品名/代码" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  <button className="btn btn-primary" type="button" onClick={handleSearch}>搜索</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default Search
