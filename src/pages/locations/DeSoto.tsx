import LocationPage from "./LocationPage";

const defaultHours = [
  { day: "Monday", hours: "8:30 AM – 4:30 PM" },
  { day: "Tuesday", hours: "8:30 AM – 4:30 PM" },
  { day: "Wednesday", hours: "8:30 AM – 4:30 PM" },
  { day: "Thursday", hours: "8:30 AM – 4:30 PM" },
  { day: "Friday", hours: "8:00 AM – 12:00 PM" },
  { day: "Sat & Sun", hours: "Closed" },
];

const DeSoto = () => (
  <LocationPage
    name="DeSoto"
    isPrimary
    address="2611 Bolton Boone Dr"
    city="DeSoto, TX 75115"
    phone="(972) 274-5708"
    phoneRaw="+19722745708"
    description="Our primary location in DeSoto serves the southern Dallas–Fort Worth area with comprehensive podiatric care."
    googleMapsUrl="https://www.google.com/maps/place/Infinity+Foot+%26+Ankle+-+DeSoto/@32.642802,-96.882069,89366m/data=!3m1!1e3!4m6!3m5!1s0x864e91608ccfa62f:0xac3189bac34443ca!8m2!3d32.6428108!4d-96.8789563!16s%2Fg%2F1tfrxx7k?hl=en-US&entry=ttu"
    mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3361.5!2d-96.8571!3d32.5940!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e91608ccfa62f%3A0xac3189bac34443ca!2sInfinity+Foot+%26+Ankle+-+DeSoto!5e0!3m2!1sen!2sus!4v1"
    hours={defaultHours}
  />
);

export default DeSoto;
