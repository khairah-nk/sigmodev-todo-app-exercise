import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

type BarProps = {
  likes: number;
  dislikes: number;
};

// Component 1: the bar
const Bar = ({ likes, dislikes }: BarProps) => {
  const total = likes + dislikes;

  let likePercent = 0;
  let dislikePercent = 0;

  if (total > 0) {
    likePercent = (likes / total) * 100;
    dislikePercent = (dislikes / total) * 100;
  }

  return (
    <div className="progress mt-3">
      <div
        className="progress-bar bg-success"
        style={{ width: `${likePercent}%` }}
      ></div>
      <div
        className="progress-bar bg-danger"
        style={{ width: `${dislikePercent}%` }}
      ></div>
    </div>
  );
}; // Bar ends here

// Component 2: the buttons + the bar
const LikeCounter = () => {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  const AddLike = () => {
    setLikes(likes + 1);
  };

  const AddDislike = () => {
    setDislikes(dislikes + 1);
  };

  return (
    <div className="p-3 text-center">
      <button className="btn btn-success me-2" onClick={AddLike}>
        Like {likes}
      </button>
      <button className="btn btn-danger" onClick={AddDislike}>
        Dislike {dislikes}
      </button>

      <Bar likes={likes} dislikes={dislikes} />
    </div>
  );
}; // LikeCounter ends here

export default LikeCounter;