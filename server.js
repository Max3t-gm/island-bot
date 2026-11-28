// Острів поселенців: Telegram-бот + статичний сервер гри (Mini App).
// Змінні середовища:
//   BOT_TOKEN  — токен від @BotFather (обов'язково)
//   GAME_URL   — публічна HTTPS-адреса цього сервісу, наприклад https://island.onrender.com
//   PORT       — порт (Render задає сам)

const path = require('path');
const express = require('express');
const { Bot } = require('grammy');

const BOT_TOKEN = process.env.BOT_TOKEN;
const GAME_URL = process.env.GAME_URL;
const PORT = process.env.PORT || 3000;

if (!BOT_TOKEN) throw new Error('Не задано BOT_TOKEN');
if (!GAME_URL || !GAME_URL.startsWith('https://')) throw new Error('GAME_URL має починатися з https://');

// 1) Сервер гри: віддає index.html з кореня репозиторію (це island.html, перейменований)
const app = express();
app.get('/health', (_req, res) => res.send('ok'));
app.get(['/', '/index.html'], (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));

// Картинки й музика гри: адреса /_blob/<id> віддає файл із корня репозиторію за картою art-map.json
const ART = JSON.parse(require('fs').readFileSync(path.join(__dirname, 'art-map.json'), 'utf-8'));
const TYPES = { webp: 'image/webp', webm: 'video/webm' };
app.get('/_blob/:id', (req, res) => {
  const file = ART[req.params.id];
  if (!file) return res.status(404).send('not found');
  const ext = file.split('.').pop();
  res.type(TYPES[ext] || 'application/octet-stream');
  res.set('Cache-Control', 'public, max-age=86400');
  res.sendFile(path.join(__dirname, file), (err) => { if (err && !res.headersSent) res.status(404).end(); });
});
app.listen(PORT, () => console.log(`Гра на порту ${PORT}`));

// 2) Бот: кнопка відкриває гру всередині Telegram
const bot = new Bot(BOT_TOKEN);

const playKeyboard = {
  inline_keyboard: [[{ text: '🏝 Грати', web_app: { url: GAME_URL } }]],
};

bot.command('start', (ctx) =>
  ctx.reply('Ласкаво просимо на Острів поселенців! Натисни «Грати», щоб почати.', {
    reply_markup: playKeyboard,
  })
);

bot.command('play', (ctx) =>
  ctx.reply('Гра готова:', { reply_markup: playKeyboard })
);

bot.catch((err) => console.error('Помилка бота:', err.error || err));

bot.start({
  onStart: (info) => console.log(`Бот запущено: @${info.username}`),
});
