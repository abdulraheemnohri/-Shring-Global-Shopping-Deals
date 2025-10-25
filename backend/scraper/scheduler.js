const cron = require('node-cron');
const { scrapeGoogle } = require('./googleScraper');
const { parseDeal } = require('./dealParser');
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./backend/db/database.sqlite');

// Schedule to run every 12 hours
cron.schedule('0 */12 * * *', async () => {
    console.log('Running scheduled job: fetching deals');
    const countries = await new Promise((resolve, reject) => {
        db.all('SELECT * FROM countries', (err, rows) => {
            if (err) reject(err);
            resolve(rows);
        });
    });

    for (const country of countries) {
        console.log(`Fetching deals for ${country.name}`);
        const urls = await scrapeGoogle(`site:amazon.com "discount" OR "offer" OR "deal" in ${country.name}`);

        for (const url of urls) {
            try {
                const deal = await parseDeal(url);
                db.run('INSERT INTO deals (title, price, discount, url, image, country, source_site) VALUES (?, ?, ?, ?, ?, ?, ?)',
                    [deal.title, deal.price, deal.discount, deal.url, deal.image, country.name, 'amazon.com']);
            } catch (error) {
                console.error(`Error parsing deal from ${url}:`, error);
            }
        }
    }
});
