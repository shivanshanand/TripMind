import Tesseract from "tesseract.js";

const extractTextFromImage = async (filePath) => {
  const result = await Tesseract.recognize(filePath, "eng", {
    logger: (message) => {
      console.log(message);
    },
  });

  return result.data.text;
};

export default extractTextFromImage;
