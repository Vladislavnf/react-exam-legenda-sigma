import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from './routes/tasks';

// 1. Сначала загружаем переменные окружения
dotenv.config();

// 2. Инициализируем приложение app
const app = express();
const PORT = process.env.PORT || 5000;

// 3. Подключаем CORS для твоего фронтенда (настройки переехали сюда, строго после создания app)
app.use(cors({ 
  origin: 'http://localhost:5173',
  credentials: true // пригодится, если в будущем добавишь куки или сессии
})); 

// 4. Остальные мидлвары
app.use(express.json({ limit: '50mb' })); 

// Мидлвар для динамической искусственной задержки
app.use((req, res, next) => {
  const delay = Number(process.env.RESPONSE_DELAY) || 0;
  if (delay > 0) {
    setTimeout(next, delay);
  } else {
    next();
  }
});

// 5. Маршруты
app.use('/api', taskRoutes);

app.get("/", (req, res) => {
  res.send("✅ Backend працює!");
});
// 6. Запуск сервера
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущено на порту ${PORT}`);
  console.log(`⏳ Штучна затримка відповідей: ${process.env.RESPONSE_DELAY || 0}мс`);
});