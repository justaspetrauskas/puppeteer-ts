import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import {scrapeWebsite} from './puppeteer.js';

const app = express();

app.use(cors({
  origin: true,
  credentials: true,
  methods: ['POST', 'OPTIONS']
}));

app.use(express.json({ limit: '10mb' }));

app.use((req, res, next) => {
  const apiKey = req.headers.authorization?.replace('Bearer ', '');
  
  if (apiKey !== process.env.API_SECRET) {
    return res.status(401).json({ 
      success: false, 
      error: 'Invalid API key' 
    });
  }
  
  next();
});

app.post('/api/scrape', async (req, res) => {
  try {
    const { url } = req.body;
    
    const scrapingResult = await scrapeWebsite(url);
    res.status(200).json(scrapingResult);
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Puppeteer service on port ${PORT}`));




