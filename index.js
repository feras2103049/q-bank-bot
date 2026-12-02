const { Telegraf, Markup } = require('telegraf');
const http = require('http');
const { aliQuestions, badrQuestions } = require('./questions');

const bot = new Telegraf(process.env.BOT_TOKEN);

const mainMenu = Markup.inlineKeyboard([
  [Markup.button.callback('التدريب على العملي (علي الزهراني)', 'ali_practical')],
  [Markup.button.callback('التدريب على النظري (بدر الأحمدي)', 'bader_theoretical')]
]);

async function sendLongText(ctx, text) {
  const content = String(text || 'لا توجد أسئلة متاحة حالياً.');
  const maxLen = 3800;

  for (let i = 0; i < content.length; i += maxLen) {
    await ctx.reply(content.slice(i, i + maxLen));
  }
}

bot.start((ctx) => {
  return ctx.reply(
    'مرحباً بك في بوت بنك الأسئلة الأكاديمي. اختر المدرب المطلوب:',
    mainMenu
  );
});

bot.action('ali_practical', async (ctx) => {
  await ctx.answerCbQuery();
  await sendLongText(ctx, aliQuestions);
  return ctx.reply('اختر مدرب آخر أو عد للقائمة:', mainMenu);
});

bot.action('bader_theoretical', async (ctx) => {
  await ctx.answerCbQuery();
  await sendLongText(ctx, badrQuestions);
  return ctx.reply('اختر مدرب آخر أو عد للقائمة:', mainMenu);
});

bot.launch();
console.log('البوت يعمل الآن...');

const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Bot is running');
}).listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
