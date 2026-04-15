// Импортируем необходимые модули
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Импортируем наши компоненты
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Users from './pages/Users';

// Импортируем стили
import './styles/App.css';

// Главный компонент приложения
function App() {
  return (
    // Router оборачивает всё приложение для работы с маршрутизацией
    <Router>
      <div>
        {/* Навигационная панель (отображается на всех страницах) */}
        <Navbar />
        
        {/* Контейнер для контента */}
        <div className="container">
          {/* Routes определяет, какой компонент показывать в зависимости от URL */}
          <Routes>
            {/* Путь "/" (главная страница) показывает компонент Home */}
            <Route path="/" element={<Home />} />
            
            {/* Путь "/users" показывает компонент Users */}
            <Route path="/users" element={<Users />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
