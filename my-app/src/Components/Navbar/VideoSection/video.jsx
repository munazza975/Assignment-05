import "./video.css";
import videoFile from "../../../assets/byd-shark-dvc-6.webm";

export default function Video() {
  return (
    <div className="video-container">
      <video
        className="video"
        controls
        playsInline
        preload="metadata"
      >
        <source src={videoFile} type="video/webm" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}