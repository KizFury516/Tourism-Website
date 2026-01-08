import promoVideo from "../assets/video/video_city.mp4";

function VideoSection() {
  return (
    <section>
      <h2>Discover the City</h2>
      <video controls width="55%" style={{ display: "block", margin: "30px auto" }}>
        <source src={promoVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
}

export default VideoSection;
