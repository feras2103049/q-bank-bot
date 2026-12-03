const http = require('http');
const { Telegraf, Markup } = require('telegraf');
const { aliQuestions, baderQuestions } = require('./questions');

// إنشاء خادم HTTP بسيط لإبقاء Render و UptimeRobot متصلين بنجاح
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('البوت يعمل بنجاح ومستيقظ 24/7!');
});

const PORT = process.env.PORT || 10000;
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

// إعداد البوت
const bot = new Telegraf(process.env.BOT_TOKEN || '7788518462:AAGu0tiI7l9yVppxg_GMUWVepaO6ZIPURs8');

bot.start((ctx) => {
  return ctx.reply(
    'مرحباً بك في بوت بنك الأسئلة الأكاديمي. اختر المدرب المطلوب:',
    Markup.inlineKeyboard([
      [Markup.button.callback('المدرب علي الزهراني (العملي)', 'ali_practical')],
      [Markup.button.callback('المدرب بدر الأحمدي (النظري)', 'bader_theoretical')]
    ])
  );
});

bot.action('ali_practical', async (ctx) => {
  await ctx.answerCbQuery();
  return ctx.reply(aliQuestions);
});

bot.action('bader_theoretical', async (ctx) => {
  await ctx.answerCbQuery();
  return ctx.reply(baderQuestions);
});

bot.launch();
console.log('...البوت يعمل الآن');

// إغلاق نظيف يمنع تضارب الجلسات عند إعادة التشغيل
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
