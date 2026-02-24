import LocationPage from "./LocationPage";

const defaultHours = [
  { day: "Monday", hours: "8:30 AM – 4:30 PM" },
  { day: "Tuesday", hours: "8:30 AM – 4:30 PM" },
  { day: "Wednesday", hours: "8:30 AM – 4:30 PM" },
  { day: "Thursday", hours: "8:30 AM – 4:30 PM" },
  { day: "Friday", hours: "8:00 AM – 12:00 PM" },
  { day: "Sat & Sun", hours: "Closed" },
];

const Sunnyvale = () => (
  <LocationPage
    name="Sunnyvale"
    address="490 US Highway 80 #200"
    city="Sunnyvale, TX 75182"
    phone="(972) 274-5708"
    phoneRaw="+19722745708"
    description="Our Sunnyvale office serves the eastern Dallas–Fort Worth area with expert foot and ankle care."
    googleMapsUrl="https://www.google.com/maps/place/490+US+Hwy+80+%23200,+Sunnyvale,+TX+75182"
    mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3356.0!2d-96.5600!3d32.7800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864ea0000000000%3A0x0!2s490+US+Highway+80+%23200%2C+Sunnyvale%2C+TX+75182!5e0!3m2!1sen!2sus!4v1"
    hours={defaultHours}
  />
);

export default Sunnyvale;
