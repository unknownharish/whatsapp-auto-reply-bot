const { chromium } = require('playwright');
const path = require('path');
const { enhanceMessage } = require('./utils/gemini');
const dotenv = require('dotenv');
dotenv.config();

(async () => {
    const userDataDir = 'C:\\Users\\haris\\whatsapp-playwright-profile';

    const browserContext = await chromium.launchPersistentContext(userDataDir, {
        headless: false,
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        args: ['--start-maximized'],
    });

    const page = await browserContext.newPage();

    // Open WhatsApp Web
    await page.goto('https://web.whatsapp.com');
    console.log('✅ Launched WhatsApp Web with persistent profile');

    await page.waitForTimeout(15000);

    let lastMessageMap = new Map(); // store last message text per chat

    const userName = process.env.CONTACT_NAME ; 
    const yourName = process.env.YOUR_NAME;

    while (true) {
        try {
            // Click the chat
            await page.getByLabel('Chat list').getByText(userName, { exact: true }).click();

            const title = userName; // ✅ FIX: define title

            // get all text messages
            const messages = await page.$$eval('div.copyable-text[data-pre-plain-text]', (els) =>
                els.map(el => {
                    const meta = el.getAttribute('data-pre-plain-text') || '';
                    const textSpan = el.querySelector('span[dir]');
                    const text = textSpan ? textSpan.innerText.trim() : '';
                    const match = meta.match(/\]\s*(.*?):\s*$/);
                    const sender = match ? match[1].trim() : 'You';
                    return { sender, text };
                }).filter(msg => msg.text)
            );


            console.log('Messages found:', messages.length);

            if (messages.length === 0) {
                await page.waitForTimeout(3000);
                continue;
            }

            const lastText = messages[messages.length - 1];
            const prevText = lastMessageMap.get(title);
            console.log('Last message:', JSON.stringify(lastText));

            if (lastText !== prevText && lastText.sender != yourName) {
                console.log(`💬 New message detected from ${title}: "${lastText}"`);

                const generatedMessage = await enhanceMessage(messages.slice(-10));

                const messageBox = await page.$('div[contenteditable="true"][data-tab="10"]');
                await messageBox.click();
                await page.keyboard.type(generatedMessage, { delay: 50 });
                await page.keyboard.press('Enter');

                lastMessageMap.set(title, lastText);
            }

        } catch (error) {
            console.error('❌ Error:', error.message);
        }

        await page.waitForTimeout(5000);
    }

})();
