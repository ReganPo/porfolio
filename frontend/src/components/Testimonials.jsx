import "./Testimonials.css";

const data = [
  { text: "Regan is passionate and reliable.", author: "Mentor" },
  { text: "Always delivers quality solutions.", author: "Client" },
];

function Testimonials() {
  return (
    <section className="centered-section">
      <h2>Testimonials</h2>

      <div className="testimonial-grid">
        {data.map((t, i) => (
          <div className="testimonial" key={i}>
            <p className="quote">“{t.text}”</p>
            <p className="author">- {t.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
