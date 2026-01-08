import cityImage from "../assets/images/image1.jpg";

function ImageSection({ small }) {
  return (
    <div style={{ flex: 1 }}>
      <img
        src={cityImage}
        alt="Edited view of Calella"
        style={{
          width: small ? "60%" : "100%",
          borderRadius: "10px",
          display: "block",
          marginLeft: "auto",
        }}
      />
    </div>
  );
}

export default ImageSection;
