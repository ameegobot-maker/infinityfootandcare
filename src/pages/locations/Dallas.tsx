import LocationPage from "./LocationPage";

const defaultHours = [
  { day: "Monday", hours: "8:30 AM – 4:30 PM" },
  { day: "Tuesday", hours: "8:30 AM – 4:30 PM" },
  { day: "Wednesday", hours: "8:30 AM – 4:30 PM" },
  { day: "Thursday", hours: "8:30 AM – 4:30 PM" },
  { day: "Friday", hours: "8:00 AM – 12:00 PM" },
  { day: "Sat & Sun", hours: "Closed" },
];

const Dallas = () => (
  <LocationPage
    name="Dallas"
    address="3500 Oaklawn Ave #380"
    city="Dallas, TX 75219"
    phone="(972) 274-5708"
    phoneRaw="+19722745708"
    description="Our Dallas office on Oaklawn Avenue provides convenient podiatric care for the central Dallas area."
    googleMapsUrl="https://www.google.com/maps/place/3500+Oak+Lawn+Ave+%23+380,+Dallas,+TX+75219,+USA/@32.811842,-96.805029,89196m/data=!3m1!1e3!4m6!3m5!1s0x864e9ece500ba4a7:0xbb11b68159d33fb6!8m2!3d32.8118421!4d-96.8050287!16s%2Fg%2F11qpmz7r4r?hl=en-US&entry=ttu"
    mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3354.5!2d-96.8100!3d32.8100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e9ece500ba4a7%3A0xbb11b68159d33fb6!2s3500+Oak+Lawn+Ave+%23+380%2C+Dallas%2C+TX+75219!5e0!3m2!1sen!2sus!4v1"
    hours={defaultHours}
  />
);

export default Dallas;
