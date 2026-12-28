import entranceCover from "../assets/books/cipet-entrance-exam-2027-cover.jpeg";
import entrancePreview1 from "../assets/books/cipet-entrance-exam-2027-preview-1.jpeg";
import entrancePreview2 from "../assets/books/cipet-entrance-exam-2027-preview-2.jpeg";
import entrancePreview3 from "../assets/books/cipet-entrance-exam-2027-preview-3.jpeg";
import testingCover from "../assets/books/plastic-testing-cover.jpeg";
import testingPreview1 from "../assets/books/plastic-testing-preview-1.jpeg";
import testingPreview2 from "../assets/books/plastic-testing-preview-2.jpeg";
import testingPreview3 from "../assets/books/plastic-testing-preview-3.jpeg";
import testingPreview4 from "../assets/books/plastic-testing-preview-4.jpeg";
import testingPreview5 from "../assets/books/plastic-testing-preview-5.jpeg";
import testingPreview6 from "../assets/books/plastic-testing-preview-6.jpeg";
import materialsCover from "../assets/books/plastics-materials-cover.jpeg";
import materialsPreview1 from "../assets/books/plastics-materials-preview-1.jpeg";
import materialsPreview2 from "../assets/books/plastics-materials-preview-2.jpeg";
import materialsPreview3 from "../assets/books/plastics-materials-preview-3.jpeg";
import materialsPreview4 from "../assets/books/plastics-materials-preview-4.jpeg";
import materialsPreview5 from "../assets/books/plastics-materials-preview-5.jpeg";

export const books = [
  {
    title: "CIPET Entrance Exam 2027",
    description: "Hindi + English question bank with exam-based questions and practice MCQs.",
    price: "₹99",
    cover: entranceCover,
    previews: [entrancePreview1, entrancePreview2, entrancePreview3],
  },
  {
    title: "Plastic Testing",
    description: "Handwritten notes, MCQs, test methods and solved numericals.",
    price: "₹99",
    cover: testingCover,
    previews: [testingPreview1, testingPreview2, testingPreview3, testingPreview4, testingPreview5, testingPreview6],
  },
  {
    title: "Plastics Materials & Applications II",
    description: "Handwritten notes, solved questions and concept diagrams.",
    price: "₹79",
    cover: materialsCover,
    previews: [materialsPreview1, materialsPreview2, materialsPreview3, materialsPreview4, materialsPreview5],
  },
];

export const bookOrderUrl = (title) => {
  const message = `I want to buy ${title}. Please share the purchase details.`;
  return `https://wa.me/916399766825?text=${encodeURIComponent(message)}`;
};
