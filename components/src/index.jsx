import React from "react";
import { createRoot } from "react-dom/client";
import Comment from "./components/comment";
import Approve from "./components/approve";

const App = () => {
  return (
    <div className="ui container comments">
      <Approve>
        <Comment
          author="Alexander"
          timeAgo="Today at 4:45PM"
          textComment="Nice blog post!"
        />
      </Approve>
      <Approve>
        <Comment
          author="Sam"
          timeAgo="Today at 2:00PM"
          textComment="Hey man, well done!"
        />
      </Approve>

      <Approve>
        <Comment
          author="James"
          timeAgo="Yesterday at 5:00PM"
          textComment="You rock!"
        />
      </Approve>
    </div>
  );
};

createRoot(document.querySelector("#root")).render(<App />);
