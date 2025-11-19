const telegramBot = require('node-telegram-bot-api');
const dotenv = require('dotenv');
const { default: axios } = require('axios');

dotenv.config();

// console.log(process.env.TELEGRAM_TOKEN);

const bot = new telegramBot(process.env.TELEGRAM_TOKEN, { polling: true });

// bot.on('message', (msg) => {
//     console.log("message recevied on the bot",Option);
//     bot.sendMessage(Option.chat.id,"hello from bot");
// })

bot.onText(/\/joke/,async(Option)=>{
    const response = await axios.get('https://official-joke-api.appspot.com/random_joke');

    console.log(response.data);
    
    const setup = response.data.setup;
    const punchline = response.data.punchline;

    bot.sendMessage(Option.chat.id,`${setup}\n\n${punchline}`);
})