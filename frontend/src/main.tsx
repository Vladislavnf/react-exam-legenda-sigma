import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; // 1. Импортируем провайдер и клиент
import App from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Не найден элемент #root в index.html");
}

// 2. Создаем экземпляр клиента вне компонента
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Отключаем перезапрос при смене вкладки браузере (по желанию)
      retry: 1, // Если запрос упадет, он попробует переотправиться еще 1 раз перед тем как показать ошибку
    },
  },
});

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    {/* 3. Оборачиваем App в провайдер и передаем клиент */}
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);