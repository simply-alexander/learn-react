import React from "react";

const Comment = (props) => {
  return (
    <div className="comment">
      <a href="/" className="avatar">
        <span className="ui circular label">{props.author[0]}</span>
      </a>
      <div className="content">
        <a href="/" className="author">
          {props.author}
        </a>
      </div>
      <div className="metadata">
        <span className="date"> {props.timeAgo} </span>
      </div>
      <div className="content"> {props.textComment} </div>
    </div>
  );
};

export default Comment;
