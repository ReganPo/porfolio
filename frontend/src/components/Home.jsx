import profile from "../assets/regan.jpg";

function Home() {
  return (
    <section id="home" style={{ textAlign: "center" }}>
      <img
        src={profile}
        alt="Regan profile"
        style={{
          width: "160px",
          borderRadius: "50%",
          marginBottom: "20px",
        }}
      />
      <h2>Hi, I’m Regan</h2>
      <p>Software Developer | React & Django</p>
    </section>
  );
}

export default Home;
