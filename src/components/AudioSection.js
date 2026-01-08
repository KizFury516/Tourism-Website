import cityAudio from "../assets/audio/BackgroundMusic.mp3";

function AudioSection() {
  return (
    <section>
      <h2>Audio Tour</h2>
      <audio controls>
        <source src={cityAudio} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </section>
  );
}

export default AudioSection;
