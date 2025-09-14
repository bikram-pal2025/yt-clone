import React, { useEffect, useState } from "react";
import "./Feed.css";
import moment from "moment";

import thumbnail1 from "../../assets/thumbnail1.png";

import { Link } from "react-router-dom";
import { API_KEY, valueConverter } from "../../data";

const Feed = ({ catagory }) => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const videoList_url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=IN&maxResults=100&videoCategoryId=${catagory}&key=${API_KEY}`;
    const response = await fetch(videoList_url);
    const result = await response.json();
    setData(result.items);
  };

  useEffect(() => {
    fetchData();
  }, [catagory]);

  return (
    <div className="feed">
    {data.map((item,index)=>{
      return(
        <Link to={`video/${item.snippet.categoryId}/${item.id}`} className="card">
        <img src={item.snippet.thumbnails.medium.url} alt="" />
        <h2>
         {item.snippet.title}
        </h2>
        <h3>{item.snippet.channelTitle}</h3> <p>{valueConverter(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}</p>

      </Link>
      )
    })}
      
    </div>
  );
};

export default Feed;
