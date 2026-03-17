import { cardData } from "../../data";
import Card  from "./Card";

function Home() {
  return <section id="home">
    <div classname="container">
        <div className="home-header">
            <span>
                6<span>th</span>
            </span>
            <h1>Of <span>October</span> Technological <span>University</span></h1>
            <p>October Technological University provides modern education, innovative programs, and a supportive environment that prepares students for successful careers in technology and engineering.</p>
            <a href="#" class="btn btn-green">
                Get in Touch
                </a>
            <a href="#" class="btn btn-transparent">
                About Us
                </a>
        </div>
        <div className="card-container">
            {cardData.map((card) => {
  const { title, id, bgColor, color, description, img } = card;

  return (
    <Card
      key={id}
      title={title}
      bgColor={bgColor}
      color={color}
      description={description}
      img={img}
    />
  );
})}
        </div>
    </div>
  </section>;
}

export default Home;
