import { companyConfig } from "../company.config";

export const faq = [
  {
    title: "Getting started with lessons",
    id: "started",
    questions: [
      {
        question: "What age can I start driving lessons?",
        answer:
          "You can usually start learning to drive a car from the age of 17, provided you hold a valid provisional driving licence. There are some exceptions for certain disability-related benefits.",
      },
      {
        question:
          "Do I need a provisional driving licence before starting lessons?",
        answer:
          "Yes. You must hold a valid provisional driving licence before you can begin driving lessons on public roads.",
      },
      {
        question: "Do I need any previous driving experience?",
        answer:
          "Absolutely not! Whether you've never sat behind the wheel before or have had some previous experience, our instructors will work with you at your own pace and help build your confidence.",
      },
      {
        question: "How do I book my first driving lesson?",
        answer: `Simply contact ${companyConfig.shortName} through our website, Facebook page or by telephone. Let us know whether you're looking for manual or automatic lessons, where you're based and your availability, and we'll help you get started.`,
      },
      {
        question: "How long is a driving lesson?",
        answer:
          "Our standard driving lessons are 1.5 hours long, giving you plenty of time to practise, develop your skills and make progress.",
      },
    ],
  },

  {
    title: "Manual and automatic lessons",
    id: "lessons",
    questions: [
      {
        question: `Do ${companyConfig.shortName} offer both manual and automatic lessons?`,
        answer:
          "Yes! We offer both manual and automatic driving lessons, giving you the flexibility to choose whichever suits you best.",
      },
      {
        question: "What's the difference between manual and automatic lessons?",
        answer:
          "Manual lessons involve learning to operate the clutch and change gears yourself. Automatic vehicles take care of the gear changes for you, allowing you to concentrate more on road positioning, observations and developing your driving skills.",
      },
      {
        question: "Can I switch from manual to automatic lessons?",
        answer:
          "Yes, depending on availability. If you feel automatic lessons would suit you better, speak to us and we'll discuss the options available.",
      },
      {
        question: "If I pass in an automatic car, can I drive a manual?",
        answer:
          "No. Passing your test in an automatic car normally restricts you to driving automatic vehicles. If you pass in a manual car, you can drive both manual and automatic vehicles.",
      },
    ],
  },

  {
    title: "Lessons, payments and availability",
    id: "availability",
    questions: [
      {
        question: "Do you offer intensive driving courses?",
        answer: `Yes! ${companyConfig.shortName} offers intensive driving courses for both manual and automatic learners. These are ideal for people looking to work towards their licence within a shorter timeframe. Get in touch to discuss your experience, availability and requirements.`,
      },
      {
        question: "Do you offer block bookings?",
        answer:
          "Yes, we offer block booking options. Contact us for current packages, prices and any available discounts.",
      },
      {
        question: "Do you offer blue light discounts?",
        answer:
          "Yes! We are proud to offer discounts for eligible blue light workers. Contact us to find out more.",
      },
      {
        question: "How do I pay for my driving lessons?",
        answer:
          "Lessons are payable at the start of the lesson unless an alternative payment arrangement has been agreed with your instructor beforehand.",
      },
      {
        question: "What happens if I need to cancel a lesson?",
        answer:
          "We understand that things can sometimes change. However, we operate a 48-hour cancellation policy. Lessons cancelled with less than 48 hours' notice may be charged in full.",
      },
      {
        question: "Can I choose my driving instructor?",
        answer:
          "We will always try to accommodate your preferences, subject to instructor availability and the type of tuition you require.",
      },
    ],
  },

  {
    title: "Driving tests",
    id: "tests",
    questions: [
      {
        question: "When should I book my practical driving test?",
        answer:
          "Your instructor will help you decide when you're ready. We want to make sure you have developed the necessary skills, confidence and consistency before taking your test.",
      },
      {
        question: "Will my instructor take me to my driving test?",
        answer:
          "Yes, subject to prior arrangement and availability. Your instructor can discuss the arrangements for your test day with you.",
      },
      {
        question: "What happens if I fail my driving test?",
        answer:
          "Don't worry! Failing your test isn't the end of your driving journey. Your instructor will help identify the areas that need improvement and work with you towards your next attempt.",
      },
      {
        question: "Can I use my instructor's car for my driving test?",
        answer:
          "Yes, subject to your instructor's agreement and the vehicle meeting the required test standards. Your instructor will discuss this with you beforehand.",
      },
    ],
  },

  {
    title: `Learning with ${companyConfig.shortName}`,
    id: "learning",
    questions: [
      {
        question: `What areas do ${companyConfig.shortName} Driving School cover?`,
        answer:
          "We provide driving lessons across our local service areas. Get in touch with your location and we'll confirm whether we have an instructor available in your area.",
      },
      {
        question: "Are your instructors experienced?",
        answer: `Our team is committed to providing professional, supportive tuition. ${companyConfig.shortName} was founded by two British Army veterans and has grown into a family-run driving school with both manual and automatic instruction.`,
      },
      {
        question: "I'm nervous about driving. Can you help?",
        answer:
          "Of course! It's completely normal to feel nervous when starting something new. Our aim is to create a relaxed and supportive learning environment where you can build confidence at your own pace. There's no need to feel embarrassed about being nervous.",
      },
      {
        question:
          "Can I have lessons with a family member or friend in the car?",
        answer:
          "This would need to be discussed with your instructor beforehand. Any additional passenger would need to be agreed in advance and must not interfere with the lesson.",
      },
      {
        question: `What makes ${companyConfig.shortName} Driving School different?`,
        answer: `${companyConfig.shortName} is a family-run, veteran-owned driving school built around providing friendly, supportive and professional driving tuition. We offer manual and automatic lessons, intensive courses and a team dedicated to helping learners achieve their driving goals.`,
      },
    ],
  },
];
