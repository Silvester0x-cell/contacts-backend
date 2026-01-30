const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors()); // разрешаем все запросы с браузера
app.use(express.json()); // чтобы сервер понимал JSON

// Проверка работы сервера
app.get('/', (req, res) => {
  res.send('Привет, мир!');
});

// Память для пользователей
const users = [];

// Память для контактов
const contacts = [];

// Регистрация пользователя
app.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send('Нужно имя и пароль');
  }

  // Проверяем, есть ли такой пользователь
  const existing = users.find(u => u.username === username);
  if (existing) {
    return res.status(400).send('Пользователь уже существует');
  }

  // Сохраняем пользователя
  users.push({ username, password });
  res.send('Пользователь создан!');
});

// Логин пользователя
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).send('Нужно имя и пароль');
  }

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(400).send('Неверное имя или пароль');
  }

  res.send('Успешный вход!');
});

// Создание нового контакта
app.post('/contacts', (req, res) => {
  const { username, name, phone } = req.body;

  if (!username || !name || !phone) {
    return res.status(400).send('Нужно имя пользователя, имя контакта и телефон');
  }

  contacts.push({ username, name, phone });
  res.send('Контакт создан!');
});

// Получение списка контактов для пользователя
app.get('/contacts/:username', (req, res) => {
  const { username } = req.params;

  const userContacts = contacts.filter(c => c.username === username);
  res.json(userContacts);
});

// Редактирование контакта
app.put('/contacts/edit', (req, res) => {
  const { username, oldName, newName, newPhone } = req.body;

  if (!username || !oldName || (!newName && !newPhone)) {
    return res.status(400).send('Нужно имя пользователя и старое имя контакта, а также новое имя или телефон');
  }

  const contact = contacts.find(c => c.username === username && c.name === oldName);
  if (!contact) {
    return res.status(404).send('Контакт не найден');
  }

  if (newName) contact.name = newName;
  if (newPhone) contact.phone = newPhone;

  res.send('Контакт обновлён!');
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер работает на http://localhost:${PORT}`);
});
