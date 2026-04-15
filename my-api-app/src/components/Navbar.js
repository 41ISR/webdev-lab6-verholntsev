// Импортируем React и компоненты для навигации
import React from 'react';
import { NavLink } from 'react-router-dom';

// Создаем компонент навигационной панели
function Navbar() {
  return (
    <nav className="navbar">
      {/* Ссылка на главную страницу */}
      <NavLink to="/" className="nav-link" end>
        🏠 Home
      </NavLink>
      
      {/* Ссылка на страницу пользователей */}
      <NavLink to="/users" className="nav-link">
        👥 Random Users
      </NavLink>
    </nav>
  );
}

// Экспортируем компонент для использования в других файлах
export default Navbar;
