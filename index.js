const TelegramBot = require('node-telegram-bot-api');

// Замените ТВОЙ_ТОКЕН на реальный токен из @BotFather
const token = '8053676675:AAFAhYDYRjjZUmfXFQq1jyhPZ42yIMWKc3U';

const bot = new TelegramBot(token, { polling: true });

// Ответ на /start
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const name = msg.from.first_name || 'друг';

  bot.sendMessage(chatId, `👋 Привет, ${name}!\n\nЯ бот-визитка progarma_bot.\n\n💻 Web (HTML/CSS/JS)\n🎨 3D (Blender)\n🎬 Видеомонтаж\n\nИспользуйте меню команд для навигации!`);
});

// Ответ на /portfolio
bot.onText(/\/portfolio/, (msg) => {
  bot.sendMessage(msg.chat.id, '📁 Мои работы:\n• Web-сайты\n• 3D-модели в Blender\n• Видеомонтаж');
});

// Ответ на /services
bot.onText(/\/services/, (msg) => {
  bot.sendMessage(msg.chat.id, '🛠 Услуги:\n• Верстка и разработка сайтов\n• 3D-моделирование\n• Монтаж видеороликов');
});

// Ответ на /about
bot.onText(/\/about/, (msg) => {
  bot.sendMessage(msg.chat.id, '👨‍💻 Разработчик и 3D-художник. Работаю с HTML/CSS/JS, Blender и видеоредакторами.');
});

// Ответ на /contacts
bot.onText(/\/contacts/, (msg) => {
  bot.sendMessage(msg.chat.id, '📩 Для связи напишите в личные сообщения: @ваш_ник');
});

// Ответ на /help
bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, '❓ Выберите нужную команду из меню слева от поля ввода.');
});

console.log('Бот успешно запущен!');






const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Bot is running!');
});
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});