import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function AchievementCarousel({ achievements }) {
  const settings = { dots: true, infinite: true, autoplay: true, slidesToShow: 1, slidesToScroll: 1 };

  return (
    <div className="container py-6">
      <Slider {...settings}>
        {achievements.map((a, i) => (
          <div key={i} className="text-center card">
            <img src={a.image} alt={a.title} className="mx-auto rounded-lg shadow-md" />
            <h4 className="mt-4 text-xl font-bold">{a.title}</h4>
            <p className="text-gray-600">{a.description}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
}