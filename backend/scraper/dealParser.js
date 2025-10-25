const puppeteer = require('puppeteer');
const cheerio = require('cheerio');

async function parseDeal(url) {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2' });
    const html = await page.content();
    await browser.close();

    const $ = cheerio.load(html);

    const title = $('h1').text().trim();
    // These selectors are generic and will likely need to be customized for each site
    const price = $('.price, .price-amount, [class*="price"]').first().text().trim();
    const discount = $('.discount, .sale-price, [class*="discount"]').first().text().trim();
    const image = $('img').first().attr('src');

    return {
        title,
        price,
        discount,
        url,
        image,
    };
}

module.exports = { parseDeal };
