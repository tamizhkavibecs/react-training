
import image1 from "./asserts/images/wings-of-fire.jpg";
import image2 from "./asserts/images/dreams-are-mine.jpg";
import image3 from "./asserts/images/half-girlfriend.jpg";
import image4 from "./asserts/images/ikigai.jpg";
import image5 from "./asserts/images/revolution-2020.jpg";
import image6 from "./asserts/images/can-we-be-strangers-again.jpg";

const BookData = () => {
  return [
    { id: 1, name: "Wings of fire", price: 500, image: image1 },
    { id: 2, name: "Your Dreams are Mine now", price: 250, image: image2 },
    { id: 3, name: "Half Girlfriend", price: 350, image: image3 },
    { id: 4, name: "Ikagai", price: 350, image: image4 },
    { id: 5, name: "Revolution 2020", price: 350, image: image5 },
    { id: 6, name: "Can we be Strangers again!", price: 350, image: image6 }
  ];
};

export default BookData;
