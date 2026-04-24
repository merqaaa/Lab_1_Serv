// Імпортуємо модуль http
const http = require('http');

// Визначаємо порт як константу (для подальшого винесення в .env)
const PORT = 3000; // Можна змінити на 4000 або інший

// Створюємо сервер
const server = http.createServer((req, res) => {
    // Отримуємо метод та URL запиту
    const method = req.method;
    const url = req.url;
    const timestamp = new Date().toISOString();
    
    // Логуємо метод, URL та час запиту в консоль
    console.log(`[${timestamp}] ${method} ${url}`);
    
    // Примітивна маршрутизація (самостійна робота)
    let responseText = '';
    let statusCode = 200;
    
    if (url === '/') {
        responseText = 'Home page';
    } else if (url === '/about') {
        responseText = 'About page';
    } else {
        // Для всіх інших шляхів повертаємо 404
        responseText = '404 Not Found';
        statusCode = 404;
    }
    
    // Встановлюємо заголовки відповіді
    res.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8' });
    
    // Відправляємо відповідь (для завдання 2 - з методом та URL)
    // Можна розкоментувати рядок нижче, якщо потрібно повертати метод та URL
    // res.end(`You made a ${method} request to ${url}\n${responseText}`);
    
    // Або просто повертаємо текст сторінки (для маршрутизації)
    res.end(responseText);
});

// Запускаємо сервер на вказаному порту
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}/`);
    console.log('Press Ctrl+C to stop the server');
});