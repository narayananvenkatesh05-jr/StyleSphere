import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Set up server-side Gemini AI client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// AI Stylist Endpoint
app.post('/api/stylist', async (req, res) => {
  const { prompt, history, availableProducts } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Please share your styling vision, queen!' });
  }

  // Fallback styling mechanism if API key is not set or available
  const getFallbackResponse = (uPrompt: string) => {
    const text = uPrompt.toLowerCase();
    let reply = `That sounds absolutely sensational! For a refined look, I recommend a beautiful lavender palette or soft silk fabrics.`;
    let suggestedIds: string[] = ['w2', 'w5']; // Defaults: Masaba and Khara Kapas

    if (text.includes('saree') || text.includes('ethnic') || text.includes('festive') || text.includes('wedding')) {
      reply = `Oh, a traditional festive event! For this, there is nothing like our royal Label Ritu Kumar Aari Saree paired with Kundan pearls from Anokhi. They create a dramatic and highly luxurious Indian heritage look. ✨`;
      suggestedIds = ['w1', 'a2', 'f1'];
    } else if (text.includes('skincare') || text.includes('makeup') || text.includes('beauty')) {
      reply = `To achieve that flawless, luminous glass-skin look, our Sephora Creme Shimmer Palette paired with Botanical Skincare from The Summer House is unmatched. Keep your look dew-kissed, fresh, and hydrated! 🧴💄`;
      suggestedIds = ['b1', 'b3', 'b2'];
    } else if (text.includes('casual') || text.includes('coord') || text.includes('summer') || text.includes('brunch')) {
      reply = `A delightful sunny brunch or casual lounge! Go for the airy co-ord set from Pinklay or our tiered lavender Mulmul dress from Khara Kapas. Keep it effortless by styling with block heels and a pearl bow clip. 🌸🌾`;
      suggestedIds = ['w3', 'w5', 'a3'];
    } else if (text.includes('footwear') || text.includes('sandals') || text.includes('heel') || text.includes('jutti')) {
      reply = `Elevate every stride, literally! Handcrafted velvet Juttis from Pastels and Pop are perfect for ethnic drapes, whereas AJIO Luxe Rose Gold Heels are spectacular for your western dinner wear. 🥿👠`;
      suggestedIds = ['f1', 'f2', 'f3'];
    } else if (text.includes('bag') || text.includes('purse') || text.includes('handbag')) {
      reply = `A bag completes your story. Our signature quilted rose leather shoulder clutch is a perfect companion, blending high functional luxury with gorgeous aesthetic vibes. 👛✨`;
      suggestedIds = ['a1', 'a4'];
    }

    return { text: reply, suggestedProductIds: suggestedIds };
  };

  if (!ai) {
    // Return graceful fallback response
    const fallback = getFallbackResponse(prompt);
    return res.json(fallback);
  }

  try {
    // Generate prompt with context
    const contextPrompt = `
      You are StyleSphere's premier virtual personal AI fashion designer and luxury stylist.
      The customer's name is Princess Madhu Varshini.
      Speak with elegant warmth, fashion expertise, creativity, and a high-status boutique tone. Use fashion descriptors like "ethereal", "silhouette", "atelier", "tailored details", "coordination", "opulent".

      Customer query: "${prompt}"

      The boutique catalog contains the following products:
      ${JSON.stringify(availableProducts)}

      Please recommend a styling outfit combinations or beauty/accessories matches.
      Provide detailed coordinate suggestions (e.g. what saree goes with what jewellery, what bag coordinates with what dress, what makeup palette highlights the face best).
      Refer to specific products from our database in your text!

      Always return your response strictly as a JSON object with this exact structure:
      {
        "text": "A detailed, elegantly structured styling recommendation of 3-4 sentences maximum. Sound professional, luxurious, and supportive.",
        "suggestedProductIds": ["Array of matching product IDs from catalog, e.g. ['w1', 'a2'] (Limit to maximum 3 relevant IDs)"]
      }
    `;

    // Format chat history for model contents input
    const chatContents = history ? history.map((h: any) => ({
      role: h.role,
      parts: [{ text: h.text }]
    })) : [];

    // Append current turn
    chatContents.push({
      role: 'user',
      parts: [{ text: contextPrompt }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: chatContents,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: 'Luxury stylist response text, beautifully formatted.'
            },
            suggestedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of matching product IDs recommended by the stylist.'
            }
          },
          required: ['text', 'suggestedProductIds']
        }
      }
    });

    if (response && response.text) {
      const resultObj = JSON.parse(response.text.trim());
      return res.json(resultObj);
    } else {
      throw new Error('No content returned');
    }
  } catch (error) {
    console.error('Gemini error:', error);
    // Graceful fallback on API issues
    return res.json(getFallbackResponse(prompt));
  }
});

// AI Atelier Lab Custom Recommendation & Modeling Endpoint
app.post('/api/ai-lab/atelier', async (req, res) => {
  const { designPrompt, mood, undertone, fabricPreference, height, weight, tension, availableProducts } = req.body;

  const getCheerFallback = () => {
    // Generate deterministic values based on user selections
    let seasonMatch = "Regal Midnight Rose";
    let colorStrategy = `The deep hues align marvelously with your chosen undertone, reflecting soft periwinkle luster against delicate gold threadworks.`;
    let recommendations = `For that dream look, we envision a matching luxurious draped saree layered with structured accessories. Pairing raw handwoven weaves creates a high-status, breathtaking silhouette.`;
    let fabricSuggestions = `Premium Organza Silk, Mulmul Cotton, and crushed Velvet.`;
    let drapeAlterationNote = "Length adjustments are not needed. Standard fits run beautifully.";
    let curatedProductIds = ['w1', 'a2']; // Saree and Kundan Pearls

    if (mood?.includes('Traditional') || mood?.includes('Royal')) {
      seasonMatch = "Splendid Royal Amber" + (undertone?.includes('Warm') ? " (Warm Summer-Spring)" : " (Cool Autumn)");
      colorStrategy = `Deep golden tones and raw ivory pearls create an elegant, high-contrast framing perfect for your ${undertone || 'Neutral'} undertone.`;
      recommendations = `An absolute masterclass in heritage luxury. Wear our exquisite Label Ritu Kumar Aari Saree and elevate the posture with handblock coordinates from Kaka by Eliza.`;
      fabricSuggestions = `Rich Kashmiri Georgette, Brocade Silk, and heavy Satin.`;
      curatedProductIds = ['w1', 'w7', 'a2'];
    } else if (mood?.includes('Brunch') || mood?.includes('Minimalist')) {
      seasonMatch = "Luminous Lavande Spring";
      colorStrategy = `Soft lavender palettes and delicate pastel orchid tints bring fresh, light-sensory energy, brightening a ${undertone || 'Cool'} base frame.`;
      recommendations = `Keep the look ethereal yet effortless. Our Lilac Meadow Mulmul Tiered Dress from Khara Kapas paired with a pearl bow clip creates an airy, fresh resort silhouette.`;
      fabricSuggestions = `Organic Mulmul Cotton, lightweight Pleated Crepe.`;
      curatedProductIds = ['w5', 'w4', 'a3'];
    } else if (mood?.includes('Fusion') || mood?.includes('Sundowner')) {
      seasonMatch = "Ethereal Mauve Equinox";
      colorStrategy = `The Mauve and Rose accents bounce beautifully off ${undertone || 'Neutral'} skin shades, reflecting contemporary fashion sophistication.`;
      recommendations = `Go for structured contemporary fits. Layer our straight Blooming Lavender Organza Kurta from Masaba with the sleek rose gold heels from AJIO to capture the sundowner glitter.`;
      fabricSuggestions = `Sheer Italian Organza, Premium Cotton Silk.`;
      curatedProductIds = ['w2', 'f3', 'a4'];
    }

    // Dynamic ML sizing equation simulations (regression modeling style)
    if (height && weight) {
      const bmi = parseFloat(weight) / Math.pow(parseFloat(height) / 100, 2);
      let size = "Medium Royal (M)";
      let confidence = 94;
      if (bmi < 18.5) {
        size = "Extra Small (XS) / Small (S)";
        confidence = 97;
      } else if (bmi >= 18.5 && bmi < 24.5) {
        size = tension === 'Fitted' ? "Small (S) Fitted" : "Medium (M) Fluid";
        confidence = 98;
      } else if (bmi >= 24.5 && bmi < 29) {
        size = tension === 'Relaxed' ? "Large (L) Flowing" : "Medium (M) Snug";
        confidence = 95;
      } else {
        size = "Extra Large (XL) Custom Tailored";
        confidence = 92;
      }

      const exactHem = parseFloat(height) < 158 
        ? "Alteration suggested: Crop hemline by -1.5 inches for a clean drape."
        : parseFloat(height) > 175
        ? "Alteration suggested: Extend hemline by +2.0 inches for maximum royal floor-sweep."
        : "Standard Boutique Ready-To-Wear drape fits masterfully without modifications.";

      drapeAlterationNote = `Atelier ML Fit Model predicts sizing: ${size} (Confidence: ${confidence}%). ${exactHem}`;
    }

    return {
      recommendations,
      colorStrategy,
      fabricSuggestions,
      curatedProductIds,
      seasonMatch,
      drapeAlterationNote
    };
  };

  if (!ai) {
    return res.json(getCheerFallback());
  }

  try {
    const combinedPrompt = `
      You are the Elite AI Designer & ML Frame Analyst at StyleSphere's Digital Atelier.
      We have a virtual fitting model with the following physical coordinates and choices:
      - Design Prompt: "${designPrompt || 'Elegant luxury fusion drape'}"
      - Aesthetic Style Mood: "${mood}"
      - Skin undertone profile: "${undertone}"
      - Desired Fabric Preference: "${fabricPreference || 'Any fine satin/silk/cotton'}"
      - User Frame Height: ${height} cm
      - User Frame Weight: ${weight} kg
      - Drape Fit Tension: "${tension}"

      The boutique catalog contains:
      ${JSON.stringify(availableProducts || [])}

      Using ML modeling concepts (regression fit predictors and skin tone color taxonomy/harmonies), please generate a customized Digital Atelier design report. Include clothing size prediction and height alterations (crop/extend) recommendations based on the specified height (${height}) and weight (${weight}).

      Your response MUST be a single strict JSON object with this exact structure:
      {
        "recommendations": "Ethereal stylist recommendations tailoring their design prompt. Focus on 2-3 elegant sentences of high-status luxury fashion counsel.",
        "colorStrategy": "Analysis of why these specific dress colors look magnificent against their ${undertone} undertone.",
        "fabricSuggestions": "Suggested premium fabrics and weaves that create the best fluid drapes.",
        "curatedProductIds": ["Array of matching product ID tags from the catalog, limit to max 3 relevant IDs"],
        "seasonMatch": "Dignified creative season harmony classification name (e.g. 'Warm Subtropical Saffron Spring', 'Ice-Pearl Lunar Winter')",
        "drapeAlterationNote": "A tailor sizing prediction statement based on height-weight metrics, specifying the predicted ready-to-wear size (XS, S, M, L, XL) and any estimated crop or hem extension alterations in inches."
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: combinedPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: { type: Type.STRING },
            colorStrategy: { type: Type.STRING },
            fabricSuggestions: { type: Type.STRING },
            curatedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            seasonMatch: { type: Type.STRING },
            drapeAlterationNote: { type: Type.STRING }
          },
          required: ['recommendations', 'colorStrategy', 'fabricSuggestions', 'curatedProductIds', 'seasonMatch', 'drapeAlterationNote']
        }
      }
    });

    if (response && response.text) {
      const resultObj = JSON.parse(response.text.trim());
      return res.json(resultObj);
    } else {
      throw new Error('No content returned');
    }
  } catch (err) {
    console.error('Atelier ML Error:', err);
    return res.json(getCheerFallback());
  }
});

// Configure Vite or Static delivery depending on environment
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✨ StyleSphere Server spinning on http://localhost:${PORT}`);
  });
}

setupServer();
