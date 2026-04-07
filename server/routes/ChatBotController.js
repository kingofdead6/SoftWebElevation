import genAI from '../config/geminiClient.js';
import AdditionalServices from '../models/AdditionalServices.js';
import Services from '../models/Services.js';

// Utility function to count words
const countWords = (text) => {
  return text.trim().split(/\s+/).filter((word) => word.length > 0).length;
};

// Trim or adjust text to fit a target word count
const adjustResponseLength = (text, targetWordCount, appendMessage = '') => {
  const appendWordCount = countWords(appendMessage);
  const baseTarget = targetWordCount - appendWordCount;
  let words = text.trim().split(/\s+/).filter((word) => word.length > 0);

  if (words.length > baseTarget) {
    words = words.slice(0, baseTarget);
  }

  return appendMessage ? `${words.join(' ')}\n\n${appendMessage}` : words.join(' ');
};

// Check if a message is a greeting
const isGreeting = (message) => {
  const greetings = ['hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'];
  const lowerMessage = message.toLowerCase().trim();
  return greetings.some((greeting) => lowerMessage === greeting);
};

// Check if a message is a service-related query
const isServiceQuery = (message) => {
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes('services') && (lowerMessage.includes('available') || lowerMessage.includes('list'))) {
    return 'listServices';
  }
  if (lowerMessage.includes('additional services') && (lowerMessage.includes('price') || lowerMessage.includes('cost'))) {
    return 'additionalServicesPrices';
  }

  if (lowerMessage.includes('top service') || lowerMessage.includes('best service') || lowerMessage.includes('properties')) {
    return 'topService';
  }
  return null;
};

// Fetch all services
const getServices = async () => {
  try {
    const services = await Services.find().lean();
    if (!services.length) {
      return 'No services found in the database.';
    }
    const serviceList = services.map(s => `${s.title} ($${s.price.toFixed(2)}, Ideal for: ${s.idealFor})`).join(', ');
    return `Available services: ${serviceList}.`;
  } catch (error) {
    console.error('Error fetching services:', error.message);
    return 'Unable to fetch services due to an error.';
  }
};

// Fetch additional services prices
const getAdditionalServicesPrices = async () => {
  try {
    const additionalServices = await AdditionalServices.find().lean();
    if (!additionalServices.length) {
      return 'No additional services found in the database.';
    }
    const serviceList = additionalServices.map(s => `${s.name}: $${s.price.toFixed(2)}`).join(', ');
    return `Additional services prices: ${serviceList}.`;
  } catch (error) {
    console.error('Error fetching additional services:', error.message);
    return 'Unable to fetch additional services prices due to an error.';
  }
};

// Fetch main page services
const getMainPageServices = async () => {
  try {
    const services = await Services.find({ showOnMainPage: true }).lean();
    const additionalServices = await AdditionalServices.find({ showOnMainPage: true }).lean();
    const allServices = [...services, ...additionalServices];
    if (!allServices.length) {
      return 'No services are set to display on the main page.';
    }
    const serviceList = allServices.map(s => `${s.title || s.name} ($${s.price.toFixed(2)})`).join(', ');
    return `Services displayed on the main page: ${serviceList}.`;
  } catch (error) {
    console.error('Error fetching main page services:', error.message);
    return 'Unable to fetch main page services due to an error.';
  }
};

// Fetch top service (highest priced) with properties
const getTopService = async () => {
  try {
    const services = await Services.find().lean();
    const additionalServices = await AdditionalServices.find().lean();
    const allServices = [
      ...services.map(s => ({ ...s, name: s.title, properties: s.properties || [] })),
      ...additionalServices.map(s => ({ ...s, properties: [] }))
    ];
    if (!allServices.length) {
      return 'No services found in the database.';
    }
    const topService = allServices.reduce((max, s) => (s.price > max.price ? s : max), allServices[0]);
    if (topService.properties.length) {
      return `Our top service is ${topService.name}, priced at $${topService.price.toFixed(2)}. Properties: ${topService.properties.join(', ')}.`;
    }
    return `Our top service is ${topService.name}, priced at $${topService.price.toFixed(2)}.`;
  } catch (error) {
    console.error('Error fetching top service:', error.message);
    return 'Unable to fetch top service due to an error.';
  }
};

// Controller to handle chat messages
const handleChatMessage = async (req, res) => {
  const { message = '' } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    // Check for service-related database queries
    const queryType = isServiceQuery(message);
    if (queryType) {
      let dbResponse;
      if (queryType === 'listServices') {
        dbResponse = await getServices();
      } else if (queryType === 'additionalServicesPrices') {
        dbResponse = await getAdditionalServicesPrices();
      } else if (queryType === 'mainPageServices') {
        dbResponse = await getMainPageServices();
      } else if (queryType === 'topService') {
        dbResponse = await getTopService();
      }
      const adjustedReply = adjustResponseLength(dbResponse, 100);
      return res.json({ reply: adjustedReply });
    }

    // Handle greetings
    if (isGreeting(message)) {
      const greetingPrompt = `Respond to the greeting "${message}" with a friendly message in up to 40 words, encouraging questions about services or additional services. Example: "Hello! How can I help with our services today?"`;
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      let greetingResult;
      try {
        greetingResult = await model.generateContent(greetingPrompt);
      } catch (apiError) {
        throw new Error('Failed to generate greeting response with Gemini API');
      }
      const greetingText = await greetingResult.response.text();
      const adjustedReply = adjustResponseLength(greetingText, 50);
      return res.json({ reply: adjustedReply });
    }

    // Handle general service-related queries with Gemini
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `Answer the following question about services or additional services in up to 90 words: "${message}"`;
    let responseResult;
    try {
      responseResult = await model.generateContent(prompt);
    } catch (apiError) {
      throw new Error('Failed to generate response with Gemini API');
    }
    const responseText = await responseResult.response.text();
    const adjustedReply = adjustResponseLength(responseText, 100, 'Please ask about our services for more details.');
    res.json({ reply: adjustedReply });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process request: ' + error.message });
  }
};

export default handleChatMessage;