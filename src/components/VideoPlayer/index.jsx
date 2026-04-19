import './index.css'
const VideoPlayer = () => (
  <div className="video-player-container">
    <video
      src="https://s3.ap-south-1.amazonaws.com/new-assets.ccbp.in/frontend/static-website/big_buck_bunny_crujfx.mp4"
      controls
      width="100%"
      className="video-player"
    />
    <h1 className="video-title">Big Buck Bunny</h1>
    <p className="video-stats">8,100,195 views - May 29, 2008</p>
    <hr className="horizontal-line" />
  </div>
)

export default VideoPlayer