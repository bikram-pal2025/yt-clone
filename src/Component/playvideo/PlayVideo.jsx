import React, { useEffect, useState } from "react";
import "./PlayVideo.css";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import user_profile from "../../assets/user_profile.jpg";
import { API_KEY, valueConverter } from "../../data";
import moment from "moment";
import Recommended from "../Recommend/Recommended";

const PlayVideo = ({ videoId }) => {
  const [apiData, setApiData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [commentData, setCommentData] = useState([]);

  // Fetch video data
  const fetch_videoData = async () => {
    const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`;
    const response = await fetch(videoDetails_url);
    const data = await response.json();
    setApiData(data.items[0]);
  };

  // Fetch channel data
  const fetch_otherData = async (channelId) => {
    const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,contentDetails,statistics&id=${channelId}&key=${API_KEY}`;
    const response = await fetch(channelData_url);
    const data = await response.json();
    setChannelData(data.items[0]);
  };

  // Fetch comments
  const comment_data = async () => {
    const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${API_KEY}`;
    const response = await fetch(comment_url);
    const data = await response.json();
    setCommentData(data.items || []);
  };

  // Run when videoId changes
  useEffect(() => {
    if (videoId) {
      fetch_videoData();
      comment_data(); 
    }
  }, [videoId]);

  // Run when apiData changes (fetch channel info)
  useEffect(() => {
    if (apiData?.snippet?.channelId) {
      fetch_otherData(apiData.snippet.channelId);
    }
  }, [apiData]);

  return (
    <div className="play-video">
      {/* Video Player */}
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>

      {/* Title */}
      <h3>{apiData ? apiData.snippet.title : "Title here"}</h3>

      {/* Info + Actions */}
      <div className="play-video-info">
        <p>
          {apiData ? valueConverter(apiData.statistics.viewCount) : "16k"} views
          &bull;{" "}
          {apiData ? moment(apiData.snippet.publishedAt).fromNow() : "2 days ago"}
        </p>
        <div className="actions">
          <span>
            <img src={like} alt="like" />{" "}
            {apiData ? valueConverter(apiData.statistics.likeCount) : 155}
          </span>
          <span>
            <img src={dislike} alt="dislike" />
          </span>
          <span>
            <img src={share} alt="share" /> Share
          </span>
          <span>
            <img src={save} alt="save" /> Save
          </span>
        </div>
      </div>

      <hr />

      {/* Publisher Info */}
      <div className="publisher">
        <img
          src={channelData ? channelData.snippet.thumbnails.default.url : ""}
          alt="channel logo"
        />
        <div>
          <p>{apiData ? apiData.snippet.channelTitle : ""}</p>
          <span>
            {channelData
              ? valueConverter(channelData.statistics.subscriberCount)
              : "1M"}{" "}
            subscribers
          </span>
        </div>
        <button>Subscribe</button>
      </div>

      {/* Video Description */}
      <div className="vid-description">
        <p>
          {apiData
            ? apiData.snippet.description.slice(0, 250)
            : "Description Here"}
        </p>
        <hr />

        <h4>
          {apiData ? valueConverter(apiData.statistics.commentCount) : "102"}{" "}
          Comments
        </h4>

        
        {commentData.map((item, index) => {
          return (
            <div className="comment" key={index}>
              <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
              <div>
                <h3>
                  {item.snippet.topLevelComment.snippet.authorDisplayName} <span>{moment(item.snippet.topLevelComment.snippet.publishedAt).fromNow()}</span>
                </h3>
                <p>
                {item.snippet.topLevelComment.snippet.textDisplay}
                </p>
                <div className="coment-action">
                  <img src={like} alt="" />
                  <span>{valueConverter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                  <img src={dislike} alt="" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PlayVideo;
