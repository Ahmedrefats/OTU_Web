// eslint-disable-next-line no-unused-vars
function Card({ id, img, title, description, color, bgColor }) {
  return (
    <div className="card">
      <span
        className="icon"
        style={{ color: color, backgroundColor: bgColor }}
      >
        {img}
      </span>

      <a href="">{title}</a>

      <span className= "line"></span>

      <p>{description}</p>
    </div>
  );
}

export default Card;