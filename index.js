const { Telegraf } = require('telegraf');
require('dotenv').config();
console.log(process.env)
const bot = new Telegraf(process.env.BOT_TOKEN);

const binarySearchString = `
const binarySearch = function search(arr,x) {
    let low = 0,high = arr.length-1;
    while(low <= high){
        let mid = low + Math.floor((high - low)/2);
        if(arr[mid] == x) return mid;
        else if(arr[mid] < x){
            low = mid + 1;
        }else{
            high = mid - 1;
        }
    }
    return undefined;
}
`;
try {
    bot.start((ctx) => ctx.reply('Welcome to OnJoo\'s Algo bot')); // /start

    bot.command('binarysearch',(ctx) => ctx.reply(binarySearchString))  //  /binarysearch

    bot.command('toplinuxcommands', (ctx) => ctx.reply('ls cd pwd grep rm'))

    bot.on('sticker', (ctx) => ctx.reply('❤️'));

    bot.help((ctx) => ctx.reply('🆘here')) //  /help

    bot.hears('hii', (ctx) => ctx.reply('Hey honeyy wt\'s up'))

    // bot.command('quit', async (ctx) => {
    //     //Explicit usage
    //     await ctx.telegram.leaveChat(ctx.meggasge.chat.id);

    //     // using context shortcut
    //     await ctx.leaveChat();
    // });

    bot.on('text',(ctx) => {
        console.log(ctx.update.message);
        if(ctx.update.message.text == 'I Love You'){
            ctx.reply('I Love You Too');
        }else if(ctx.update.message.text == 'onjoo'){
            ctx.reply('honeyy❤️');
        }else{
             ctx.reply('I don\'t understand humans');
        }
    });

    bot.launch();
}catch {
    console.log("unexpected command");
    
}