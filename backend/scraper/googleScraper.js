const puppeteer = require('puppeteer');

async function scrapeGoogle(query) {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(`https://www.google.com/search?q=${query}`);

    const links = await page.evaluate(() => {
        const results = [];
        const items = document.querySelectorAll('div.g');
        items.forEach((item) => {
            const link = item.querySelector('a');
            if (link) {
                results.push(link.href);
            }
        });
        return results;
    });

    await browser.close();
    return links;
}

module.exports = { scrapeGoogle };
