/* ==========================================================================
   Bhavesh Dental Care & Implant Centre — Structured Clinic & GMB Data
   ========================================================================== */

window.CLINIC_DATA = {
  name: "Bhavesh Dental Care & Implant Centre",
  shortName: "Bhavesh Dental Care",
  tagline: "Trusted Dental & Implant Care in Pandeypur, Varanasi",
  doctor: {
    name: "Dr. Brijesh Kumar Singh",
    title: "Principal Dental Surgeon & Implantologist",
    education: "Kothiwal Dental College Research Centre, Moradabad (MJP Rohilkhand University • DCI Approved)",
    certifications: [
      "Certified in Advanced Esthetic Dentistry (Famdent & IPCA)",
      "Specialized Training in Dental Implantology & Restorative Dentistry",
      "Hands-on Training in Cosmetic Dental Procedures & Smile Designing",
      "Active Participant — Indian Dental Association (IDA), Colgate & Dentsply Programs"
    ]
  },
  contact: {
    phoneDisplay: "+91 94505 87324",
    phoneHref: "tel:+919450587324",
    whatsappDigits: "919450587324",
    whatsappBase: "https://wa.me/919450587324",
    googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc4CyqfBIWIi_NCJk4EiE5QwOMdmISDFtT1RqtLO8u4CnSoWA/viewform?embedded=true"
  },
  address: {
    short: "Opposite Maruka Maa Mandir, Pandeypur, Varanasi",
    full: "Panch Koshi Road, Opposite Sri Maruka Maa Mandir, Naibasti, Pandeypur, Varanasi, Uttar Pradesh 221002",
    city: "Varanasi, Uttar Pradesh",
    mapsEmbedUrl: "https://maps-api-ssl.google.com/maps?hl=en-US&ll=25.349492,82.996843&output=embed&q=25.349437,82.996844&z=17",
    mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=25.349437,82.996844",
    streetView360Url: "https://www.google.com/maps/embed?pb=!4v1773467676842!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRGw0TDZ3cndF!2m2!1d25.34941162800877!2d82.99683988615858!3f188.04720748202635!4f8.276308562567237!5f0.7820865974627469"
  },
  hours: {
    summary: "10:00 AM – 2:00 PM & 5:00 PM – 9:00 PM",
    fullDay: "Open Daily: 10:00 AM – 9:00 PM (Walk-ins Welcome)",
    consultationFee: "₹100",
    sessions: {
      morning: {
        label: "Morning Session",
        window: "10:00 AM – 2:00 PM",
        slots: ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM"]
      },
      evening: {
        label: "Evening Session",
        window: "5:00 PM – 9:00 PM",
        slots: ["5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"]
      }
    }
  },
  rating: {
    score: "5.0",
    label: "1,000+ Patient Reviews"
  },
  videos: {
    walkthrough: {
      title: "Clinic Walkthrough — Pandeypur, Varanasi",
      embedUrl: "https://www.youtube.com/embed/M-J01wEikOM",
      description: "Step inside our modern operatory, reception, and hygienic treatment space before your visit."
    },
    shorts: [
      {
        title: "Dental Implant Surgery",
        subtitle: "Clinical procedure overview",
        embedUrl: "https://www.youtube.com/embed/frWLPLUaV4w"
      },
      {
        title: "Dental Implant Placement",
        subtitle: "Precision implant placement",
        embedUrl: "https://www.youtube.com/embed/IJ6dLIYYh7c"
      },
      {
        title: "Real Implant Treatment",
        subtitle: "Patient-focused restorative care",
        embedUrl: "https://www.youtube.com/embed/2CC7oadHVPU"
      }
    ]
  },
  serviceCategories: [
    {
      id: "dental-implants",
      title: "Dental Implants",
      subtitle: "Permanent, natural-looking tooth replacement systems engineered for long-term stability.",
      treatments: [
        { name: "Single Tooth Implant", desc: "Individual titanium implant paired with a natural ceramic crown for one missing tooth." },
        { name: "Multiple Teeth Replacement", desc: "Implant-supported bridges that restore chewing strength without grinding adjacent healthy teeth." },
        { name: "Full Mouth Implants", desc: "Comprehensive fixed restoration for patients missing most or all natural teeth." },
        { name: "Immediate Loading Implants", desc: "Accelerated protocols offering faster provisional tooth placement in eligible cases." },
        { name: "Implant-Supported Dentures", desc: "Secure, snap-in or fixed dentures that eliminate slipping and improve speech comfort." }
      ]
    },
    {
      id: "general-dentistry",
      title: "General Dentistry",
      subtitle: "Essential diagnostic and routine oral care to keep teeth and gums healthy every day.",
      treatments: [
        { name: "Comprehensive Dental Checkup", desc: "Thorough oral examination assessing teeth, gums, bite alignment, and early decay risks." },
        { name: "Digital X-Ray Diagnosis", desc: "Low-radiation digital imaging for precise root, bone, and cavity evaluation." },
        { name: "Teeth Cleaning (Scaling & Polishing)", desc: "Gentle ultrasonic plaque and tartar removal followed by smooth enamel polishing." },
        { name: "Tooth-Colored Cavity Fillings", desc: "Durable composite resin restorations matched seamlessly to your natural tooth shade." },
        { name: "Gum Disease Treatment (Pyorrhea Care)", desc: "Targeted deep cleaning and periodontal care to stop bleeding gums and protect bone support." },
        { name: "Bad Breath (Halitosis) Treatment", desc: "Root-cause assessment and hygienic therapy for lasting oral freshness." }
      ]
    },
    {
      id: "cosmetic-dentistry",
      title: "Cosmetic & Esthetic Dentistry",
      subtitle: "Tailored smile enhancements designed for natural harmony and lasting confidence.",
      treatments: [
        { name: "Teeth Whitening", desc: "Clinical brightening treatments that safely lift stains for a noticeably radiant smile." },
        { name: "Smile Designing", desc: "Customized treatment planning balancing tooth shape, shade, and facial proportions." },
        { name: "Dental Veneers", desc: "Ultra-thin ceramic or composite shells crafted to refine chipped, stained, or uneven teeth." },
        { name: "Gap Closure (Diastema Treatment)", desc: "Conservative esthetic bonding or ceramic options to close unwanted spaces between teeth." },
        { name: "Tooth Reshaping & Contouring", desc: "Subtle enamel sculpting to smooth minor edges and improve overall smile symmetry." }
      ]
    },
    {
      id: "restorative-dentistry",
      title: "Restorative Dentistry",
      subtitle: "Precision structural repair to save natural teeth and restore comfortable function.",
      treatments: [
        { name: "Root Canal Treatment (RCT – Single Sitting Option)", desc: "Gentle, painless endodontic therapy designed to eliminate infection and preserve your natural tooth." },
        { name: "Crowns & Bridges (Metal-Free / Zirconia)", desc: "High-strength zirconia and ceramic prosthetics offering natural translucency and snug fit." },
        { name: "Tooth Build-Up & Restoration", desc: "Core reinforcement for heavily decayed or structurally weakened teeth prior to crowning." },
        { name: "Fractured Tooth Treatment", desc: "Prompt protective repair for cracked, broken, or trauma-affected teeth." }
      ]
    },
    {
      id: "orthodontics",
      title: "Orthodontic Treatment",
      subtitle: "Modern alignment solutions for straighter teeth and balanced bite function.",
      treatments: [
        { name: "Metal Braces", desc: "Proven, durable orthodontic brackets delivering reliable alignment for complex bite concerns." },
        { name: "Ceramic Braces", desc: "Tooth-colored discreet brackets offering effective correction with reduced visibility." },
        { name: "Invisible Aligners (Clear Aligners)", desc: "Removable, nearly invisible custom trays for comfortable and flexible teeth straightening." }
      ]
    },
    {
      id: "pediatric-dentistry",
      title: "Pediatric Dentistry",
      subtitle: "Gentle, reassuring dental care tailored specifically for children and young smiles.",
      treatments: [
        { name: "Kids Dental Checkup", desc: "Friendly introductory visits tracking healthy eruption and building positive dental habits." },
        { name: "Milk Tooth Filling", desc: "Pain-free restorations preserving baby teeth until permanent teeth erupt naturally." },
        { name: "Preventive Fluoride Treatment", desc: "Protective mineral applications that strengthen developing enamel against cavities." },
        { name: "Habit Breaking Appliances", desc: "Custom gentle appliances supporting correction of thumb sucking or tongue thrusting." }
      ]
    },
    {
      id: "oral-surgery",
      title: "Oral Surgery",
      subtitle: "Safe, sterile minor surgical procedures performed with local anesthesia and patient comfort.",
      treatments: [
        { name: "Tooth Extraction (Normal & Surgical)", desc: "Atraumatic removal of non-restorable or severely damaged teeth with clear aftercare guidance." },
        { name: "Wisdom Tooth Removal", desc: "Careful evaluation and comfortable removal of impacted or painful third molars." },
        { name: "Minor Oral Surgeries", desc: "Targeted soft-tissue and bone-level surgical care supporting long-term oral health." }
      ]
    },
    {
      id: "preventive-care",
      title: "Preventive Dental Care",
      subtitle: "Proactive protection designed to prevent dental problems before they start.",
      treatments: [
        { name: "Regular Dental Checkups", desc: "Scheduled six-month evaluations helping detect cavities and gum issues early." },
        { name: "Oral Hygiene Education", desc: "Practical brushing, flossing, and interdental care routines tailored to your needs." },
        { name: "Dental Sealants & Preventive Care", desc: "Protective coatings applied to molar grooves to help block cavity-causing bacteria." },
        { name: "Diet Counseling for Oral Health", desc: "Clear nutrition guidance to minimize enamel erosion and decay risk." }
      ]
    },
    {
      id: "advanced-treatments",
      title: "Advanced Treatments",
      subtitle: "Specialized digital and laser-assisted therapies for complex restorative cases.",
      treatments: [
        { name: "Laser Dentistry", desc: "Minimally invasive laser procedures supporting faster healing and reduced discomfort." },
        { name: "Digital Smile Designing (DSD)", desc: "Digital preview planning to align clinical outcomes with your aesthetic expectations." },
        { name: "Full Mouth Rehabilitation", desc: "Multi-disciplinary restoration rebuilding bite height, comfort, and natural aesthetics." },
        { name: "TMJ (Jaw Pain) Treatment", desc: "Diagnostic assessment and conservative therapy for jaw clicking, tension, or discomfort." }
      ]
    }
  ],
  faqs: [
    {
      q: "What are the clinic timings at Bhavesh Dental Care & Implant Centre?",
      a: "We welcome patients daily in two convenient sessions: Morning from 10:00 AM to 2:00 PM and Evening from 5:00 PM to 9:00 PM. Walk-in consultations are welcome, though booking via WhatsApp helps minimize waiting time."
    },
    {
      q: "Where is the clinic located in Varanasi?",
      a: "Our clinic is located on Panch Koshi Road, Opposite Sri Maruka Maa Mandir, Naibasti, Pandeypur, Varanasi, Uttar Pradesh 221002. You can also explore our exact entrance via the interactive 360° Virtual Tour page."
    },
    {
      q: "How much is the initial dental consultation and check-up fee?",
      a: "Our standard dental consultation and oral check-up is ₹100. Treatment costs are always explained transparently before any procedure begins."
    },
    {
      q: "Do you offer painless Root Canal Treatment and Dental Implants?",
      a: "Yes. We provide modern single-sitting Root Canal Treatment options using gentle anesthesia protocols, as well as single-tooth, multiple-tooth, and full-mouth dental implant solutions."
    },
    {
      q: "How do I confirm an appointment slot?",
      a: "Complete our online appointment request form on the Appointment page and choose your preferred morning or evening slot. Submitting generates a ready-to-send WhatsApp message directly to +91 94505 87324 for instant confirmation."
    },
    {
      q: "Is the clinic suitable for children's dental care?",
      a: "Absolutely. Our Pediatric Dentistry services include gentle checkups, milk tooth fillings, preventive fluoride applications, and habit-breaking appliances in a calm, child-friendly setting."
    }
  ]
};
