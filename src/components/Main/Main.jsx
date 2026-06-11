import React, {useEffect} from "react";
import "./main.scss";
import Img from "../../Assets/bora_bora.jpg";
import Img2 from "../../Assets/machu.jpg";
import Img3 from "../../Assets/barrier_reef.jpg";
import Img4 from "../../Assets/Cappadoccia.jpg";
import Img5 from "../../Assets/Guanajuato.jpg";
import Img6 from "../../Assets/Cinque_Terre.jpg";
import Img7 from "../../Assets/Angkor_wat.jpg";
import Img8 from "../../Assets/Taj_mahal.jpg";
import Img9 from "../../Assets/Bali_island.jpg";

import Aos from 'aos';
import "aos/dist/aos.css";

import { HiOutlineLocationMarker } from "react-icons/hi";
import { HiOutlineClipboardCheck } from "react-icons/hi";


const Data = [
  {
    id: 1,
    imgSrc: Img,
    destTitle: "Bora Bora",
    location: "New Zealand",
    grade: "CULTURAL RELAX",
    fees: "$700",
    description:
      "The epitome of romance, Bora Bora is one of the best travel destinations in the world. This place is known for its luxurious stays and adventurous activities.",
  },

  {
    id: 2,
    imgSrc: Img2,
    destTitle: "Machu Picchu",
    location: "Peru",
    grade: "CULTURAL RELAX",
    fees: "$600",
    description:
      "Huyana Picchu is an Incan citadel set high in the Andes Mountains in Peru, above the Urubamba River valley. It’s renowned for its sophisticated dry-stone walls that fuse huge blocks without the use of mortar, intriguing buildings that play on astronomical alignments and panoramic views.",
  },

  {
    id: 3,
    imgSrc: Img3,
    destTitle: "Great Barrier Reef",
    location: "Australia",
    grade: "CULTURAL RELAX",
    fees: "$700",
    description:
      "One of the most remarkable Australian natural gifts, the Great Barrier Reef is a UNESCO World Heritage site known for its incredible marine life and crystal-clear waters.",
  },

  {
    id: 4,
    imgSrc: Img4,
    destTitle: "Cappadocia",
    location: "Turkey",
    grade: "CULTURAL RELAX",
    fees: "$700",
    description:
      "Cappadocia is a historical region in Central Anatolia, largely in Nevşehir Province, in Turkey. It is a popular tourist destination, as it contains unique geological, historic, and cultural features, in particular its fairy chimneys and rock formations.",
  },

  {
    id: 5,
    imgSrc: Img5,
    destTitle: "Guanajuato",
    location: "Mexico",
    grade: "CULTURAL RELAX",
    fees: "$1700",
    description:
      "Guanajuato is a city in the central part of the state of Guanajuato, Mexico. It is known for its well-preserved colonial architecture and vibrant cultural scene.",
  },

   {
    id: 6,
    imgSrc: Img6,
    destTitle: "Cinque Terre",
    location: "Italy",
    grade: "CULTURAL RELAX",
    fees: "$840",
    description:
      "Cinque Terre is a collection of five colorful coastal villages in the Italian Riviera. It is known for its terraced hillsides, scenic hiking trails, and charming architecture.",
  },

    {
    id: 7,
    imgSrc: Img7,
    destTitle: "Angkor Wat",
    location: "Cambodia",
    grade: "CULTURAL RELAX",
    fees: "$700",
    description:
      "Angkor Wat is a temple complex in Cambodia and is the world's largest religious monument. It is known for its intricate carvings and stunning architecture.",
  },

     {
    id: 8,
    imgSrc: Img8,
    destTitle: "Taj Mahal",
    location: "India",
    grade: "CULTURAL RELAX",
    fees: "$900",
    description:
      "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra. It was built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal.",
  },

      {
    id: 9,
    imgSrc: Img9,
    destTitle: "Bali Island",
    location: "Indonesia",
    grade: "CULTURAL RELAX",
    fees: "$790",
    description:
      "Bali is an Indonesian island known for its forested volcanic mountains, tropical beaches, vibrant culture, and stunning landscapes. Bali is also famous for its yoga and meditation retreats, making it a popular destination for wellness tourism.",
  },
];

const Main = () => {
   useEffect(() => {
      Aos.init({duration: 2000})
    }, [])
  return (
    <section className="main container section">
      <div className="secTitle">
        <h3 className="title">Most visited destinations</h3>
      </div>

      <div className="secContent grid">
        {Data.map(
          ({ id, imgSrc, destTitle, location, grade, fees, description }) => {
            return (
              <div data-aos="fade-up" key={id} className="singleDestination">
                <div className="imageDiv">
                  <img src={imgSrc} alt={destTitle} />
                </div>

                <div className="cardInfo">
                  <h4 className="destTitle">{destTitle}</h4>
                  <span className="continent flex">
                    {" "}
                    <HiOutlineLocationMarker className="icon" />
                    <span className="name">{location}</span>
                  </span>
                  <div className="fees flex">
                    <div className="grade">
                      <span>
                        {grade}
                        <small> +1 </small>
                      </span>
                    </div>

                    <div className="price">
                      <h5>{fees}</h5>
                    </div>
                  </div>

                  <div className="desc">
                    <p>{description}</p>
                  </div>

                  <button className="btn flex">
                    DETAILS <HiOutlineClipboardCheck className="icon" />
                  </button>
                </div>
              </div>
            );
          },
        )}
      </div>
    </section>
  );
};

export default Main;
