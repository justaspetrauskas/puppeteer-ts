import puppeteer from 'puppeteer';
import { Browser } from 'puppeteer';

export async function scrapeWebsite(url: string): Promise<any> {
   let browser: Browser | undefined;

   try {
      console.log('Starting browser...');

      // Launch browser
      browser = await puppeteer.launch({
         headless: true,
         args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage'
         ]
      });

      // Create new page
      const page = await browser.newPage();

      // Navigate to website
      console.log('Navigating to website...');
      await page.goto(url   , {
         waitUntil: 'networkidle2'
      });

      // Get page title
      const title = await page.title();
      console.log('Page title:', title);


         const pageText = await page.evaluate(() => {
			document.querySelectorAll("script, style").forEach(el => el.remove())
			return document.body.innerText.trim().replace(/\s+/g, " ").substring(0, 50000)
		})

       
      console.log('Scraping completed successfully!');
     return { success: true, text: pageText };
   } catch (error) {
      console.error('Error occurred:', error);
      return { success: false, text: error };
   } finally {
      // Always close the browser
      if (browser) {
         await browser.close();
         console.log('Browser closed');
      }
   }
}

