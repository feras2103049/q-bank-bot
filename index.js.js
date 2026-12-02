const { Telegraf, Markup } = require('telegraf');
// استدعاء ملف الأسئلة المنفصل
const { aliQuestions, baderQuestions } = require('./questions');

// ضع التوكن الخاص بك هنا (يُفضل استخدام process.env.BOT_TOKEN لحمايته)
const bot = new Telegraf(process.env.BOT_TOKEN || '7788518462:AAGu0tiI7l9yVppxg_GMUWVepaO6ZIPURs8');

// ضع التوكن الخاص بك هنا
const bot = new Telegraf('7788518462:AAGu0tiI7l9yVppxg_GMUWVepaO6ZIPURs8');

// رسالة البداية والأزرار الرئيسية
bot.start((ctx) => {
  return ctx.reply(
    'مرحباً بك في بوت بنك الأسئلة الأكاديمي. اختر المدرب المطلوب:',
    Markup.inlineKeyboard([
      [Markup.button.callback('المدرب علي الزهراني (العملي)', 'ali_practical')],
      [Markup.button.callback('المدرب بدر الأحمدي (النظري)', 'bader_theoretical')]
    ])
  );
});

// أسئلة المدرب علي (العملي) مع الإجابات
bot.action('ali_practical', async (ctx) => {
  await ctx.answerCbQuery();
  return ctx.reply(aliQuestions);
});

// أسئلة المدرب بدر (النظري) مع الإجابات
bot.action('bader_theoretical', async (ctx) => {
  await ctx.answerCbQuery();
  return ctx.reply(baderQuestions);
});

bot.launch();
console.log('...البوت يعمل الآن');
