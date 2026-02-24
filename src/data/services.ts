import diabeticImg from "@/assets/diabetic-care.jpg";
import woundCareImg from "@/assets/wound-care.jpg";
import orthoticsImg from "@/assets/orthotics.jpg";
import laserImg from "@/assets/laser-therapy.jpg";
import surgeryImg from "@/assets/surgery.jpg";
import heelPainImg from "@/assets/heel-pain.jpg";
import ingrownImg from "@/assets/ingrown-toenail.jpg";
import conservativeImg from "@/assets/conservative-treatment.jpg";
import nailFungusImg from "@/assets/nail-fungus-treatment.jpg";

export interface ServiceData {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  overview: string;
  whatWeProvide: string[];
  benefits: string[];
  relatedServices: string[];
}

export const servicesData: ServiceData[] = [
  {
    id: "diabetic-foot-care",
    title: "Diabetic Foot Care",
    shortDescription:
      "Comprehensive diabetic care from annual vascular and neurological testing to routine foot care and diabetic shoes.",
    image: diabeticImg,
    overview:
      "Comprehensive diabetic care is provided from once-a-year vascular and neurological testing to routine foot care and diabetic shoes. These visits are important to prevent ulcerations and amputations as a result of diabetes.",
    whatWeProvide: [
      "Annual comprehensive diabetic foot examinations",
      "Vascular and neurological testing",
      "Routine foot care and nail trimming",
      "Diabetic shoe fitting and prescriptions",
      "Wound prevention strategies",
      "Patient education on daily foot care",
    ],
    benefits: [
      "Early detection of complications",
      "Prevention of ulcerations and amputations",
      "Improved circulation monitoring",
      "Customized care plans",
    ],
    relatedServices: ["wound-care", "orthotics", "laser-treatment"],
  },
  {
    id: "wound-care",
    title: "Wound Care",
    shortDescription:
      "Comprehensive in-office wound evaluation with advanced biologic and hyperbaric therapies.",
    image: woundCareImg,
    overview:
      "Comprehensive in-office wound evaluation with advanced biologic and hyperbaric therapies. We provide custom offloading and surgical solutions for diabetic foot wounds, trauma wounds, and venous stasis ulcerations.",
    whatWeProvide: [
      "In-office wound assessment and debridement",
      "Advanced biologic wound therapies",
      "Hyperbaric oxygen treatment",
      "Custom offloading devices and footwear",
      "Surgical wound closure when necessary",
      "Ongoing wound monitoring and follow-up",
    ],
    benefits: [
      "Faster wound healing times",
      "Reduced risk of infection and amputation",
      "Advanced therapies not available elsewhere",
      "Comprehensive follow-up care",
    ],
    relatedServices: ["diabetic-foot-care", "surgical-treatment", "conservative-treatment"],
  },
  {
    id: "orthotics",
    title: "Custom Orthotics",
    shortDescription:
      "Doctor-led evaluation with X-rays, detailed gait and biomechanical analysis for fully customized support.",
    image: orthoticsImg,
    overview:
      "Doctor-led evaluation with X-rays and detailed gait and biomechanical analysis for fully customized orthotic support. Each orthotic is tailored to your unique foot structure to provide maximum comfort and correction.",
    whatWeProvide: [
      "Comprehensive biomechanical evaluation",
      "Digital gait analysis",
      "X-ray guided assessment",
      "Custom-molded orthotic fabrication",
      "Orthotic fitting and adjustment",
      "Follow-up evaluations and modifications",
    ],
    benefits: [
      "Improved alignment and posture",
      "Reduced foot, knee, and back pain",
      "Enhanced athletic performance",
      "Long-lasting custom support",
    ],
    relatedServices: ["heel-pain", "conservative-treatment", "diabetic-foot-care"],
  },
  {
    id: "laser-treatment",
    title: "Class IV Laser Therapy",
    shortDescription:
      "Advanced non-surgical laser therapy targeting pain at the cellular level for inflammation and fungus.",
    image: laserImg,
    overview:
      "Advanced non-surgical laser therapy that targets pain at the cellular level. This cutting-edge treatment is effective for fungal nails, neuropathy, and inflammation without medication or downtime.",
    whatWeProvide: [
      "Class IV laser treatment sessions",
      "Fungal nail laser therapy",
      "Neuropathy pain management",
      "Inflammation and soft tissue healing",
      "Non-invasive pain relief",
      "Customized treatment protocols",
    ],
    benefits: [
      "No medication or side effects",
      "Quick treatment sessions",
      "No downtime required",
      "Effective for multiple conditions",
    ],
    relatedServices: ["nail-fungus", "conservative-treatment", "heel-pain"],
  },
  {
    id: "nail-fungus",
    title: "Nail Fungus Treatment with Laser",
    shortDescription:
      "Effective laser-based treatment for stubborn fungal nail infections without oral medication.",
    image: nailFungusImg,
    overview:
      "Fungal nail infections cause thickened, discolored, and brittle nails. We offer Class IV laser treatment as an effective, non-invasive solution for persistent fungal infections that haven't responded to topical treatments.",
    whatWeProvide: [
      "Comprehensive nail evaluation and diagnosis",
      "Class IV laser fungal treatment",
      "Topical antifungal therapy",
      "Nail debridement and care",
      "Prevention education and guidance",
      "Follow-up monitoring for recurrence",
    ],
    benefits: [
      "Non-invasive treatment",
      "No oral medication side effects",
      "High success rate",
      "Minimal discomfort during treatment",
    ],
    relatedServices: ["laser-treatment", "diabetic-foot-care", "conservative-treatment"],
  },
  {
    id: "heel-pain",
    title: "Heel Pain Treatment",
    shortDescription:
      "Non-surgical approaches to heel pain including plantar fasciitis, utilizing advanced therapies.",
    image: heelPainImg,
    overview:
      "Heel pain is most commonly caused by plantar fasciitis — inflammation of the thick band of tissue connecting your heel bone to your toes. We offer comprehensive non-surgical approaches including shockwave therapy, custom orthotics, physical therapy, and advanced injection therapies.",
    whatWeProvide: [
      "Thorough diagnostic evaluation with imaging",
      "Extracorporeal shockwave therapy (ESWT)",
      "Custom orthotic prescription",
      "Physical therapy recommendations",
      "PRP and corticosteroid injections",
      "Stretching and exercise programs",
    ],
    benefits: [
      "Effective non-surgical pain relief",
      "Multiple treatment options available",
      "Personalized recovery plans",
      "Long-term prevention strategies",
    ],
    relatedServices: ["orthotics", "conservative-treatment", "laser-treatment"],
  },
  {
    id: "ingrown-toenails",
    title: "Ingrown Toenails",
    shortDescription:
      "Quick and effective in-office procedures for painful ingrown toenails.",
    image: ingrownImg,
    overview:
      "When a toenail grows into the surrounding skin, it causes pain, swelling, and potential infection. Our in-office procedures provide quick and effective relief with minimal discomfort and fast recovery.",
    whatWeProvide: [
      "In-office nail evaluation",
      "Partial nail avulsion procedures",
      "Chemical matrixectomy for permanent correction",
      "Infection management and antibiotics",
      "Post-procedure wound care",
      "Prevention education",
    ],
    benefits: [
      "Quick in-office procedure",
      "Minimal downtime",
      "Permanent correction available",
      "Immediate pain relief",
    ],
    relatedServices: ["conservative-treatment", "diabetic-foot-care", "nail-fungus"],
  },
  {
    id: "conservative-treatment",
    title: "Conservative Treatment",
    shortDescription:
      "Thorough conservative management including bracing, orthotics, PRP, and stem cell therapies.",
    image: conservativeImg,
    overview:
      "Thorough conservative management including bracing, orthotics, and splinting. We also offer Stem Cell and PRP Therapy for accelerated healing, providing non-surgical solutions for a wide range of foot and ankle conditions.",
    whatWeProvide: [
      "Custom bracing and splinting",
      "Orthotic therapy",
      "PRP (Platelet-Rich Plasma) therapy",
      "Stem cell treatments",
      "Physical therapy coordination",
      "Anti-inflammatory protocols",
    ],
    benefits: [
      "Avoid surgery when possible",
      "Cutting-edge regenerative therapies",
      "Minimal downtime",
      "Holistic treatment approach",
    ],
    relatedServices: ["orthotics", "heel-pain", "laser-treatment"],
  },
  {
    id: "surgical-treatment",
    title: "Surgical Treatment",
    shortDescription:
      "Minimally invasive procedures for bunions, hammertoes, and complex foot conditions.",
    image: surgeryImg,
    overview:
      "When conservative treatment is exhausted, we offer the most up-to-date surgical procedures, including minimally invasive procedures for bunions and hammertoes. Our surgeons use the latest techniques for optimal outcomes and faster recovery.",
    whatWeProvide: [
      "Minimally invasive bunion correction",
      "Hammertoe surgical correction",
      "Reconstructive foot surgery",
      "Ankle surgery and stabilization",
      "Fracture repair and fixation",
      "Post-surgical rehabilitation planning",
    ],
    benefits: [
      "Minimally invasive techniques",
      "Faster recovery times",
      "Latest surgical technology",
      "Comprehensive post-op care",
    ],
    relatedServices: ["conservative-treatment", "wound-care", "orthotics"],
  },
];

export const getServiceById = (id: string): ServiceData | undefined =>
  servicesData.find((s) => s.id === id);

export const getRelatedServices = (ids: string[]): ServiceData[] =>
  ids.map((id) => servicesData.find((s) => s.id === id)).filter(Boolean) as ServiceData[];
