import React, { useState, useEffect } from 'react';
import UserCard from '../components/UserCard';

// Компонент страницы пользователей
function Users() {
  // Состояния компонента
  const [users, setUsers] = useState([]);        // Массив пользователей
  const [loading, setLoading] = useState(false);  // Состояние загрузки
  const [error, setError] = useState(null);       // Состояние ошибки
  const [selectedUser, setSelectedUser] = useState(null); // Выбранный пользователь для модалки
  const [userCount, setUserCount] = useState(6);  // Количество пользователей для загрузки

  // Функция для получения пользователей из API
  const fetchUsers = async (count) => {
    setLoading(true);  // Начинаем загрузку
    setError(null);    // Сбрасываем ошибку
    
    try {
      // Отправляем запрос к Random User API
      const response = await fetch(`https://randomuser.me/api/?results=${count}`);
      
      // Проверяем, успешен ли ответ
      if (!response.ok) {
        throw new Error('Ошибка загрузки данных');
      }
      
      // Получаем данные
      const data = await response.json();
      
      // Сохраняем пользователей в состояние
      setUsers(data.results);
    } catch (error) {
      setError('Не удалось загрузить пользователей. Попробуйте снова.');
      console.error('Ошибка:', error);
    } finally {
      setLoading(false); // Завершаем загрузку
    }
  };

  // Загружаем пользователей при первом открытии страницы
  useEffect(() => {
    fetchUsers(userCount);
  }, []); // Пустой массив = один раз при монтировании

  // Обработчик обновления пользователей
  const handleRefresh = () => {
    fetchUsers(userCount);
  };

  // Обработчик изменения количества пользователей
  const handleChangeCount = (count) => {
    setUserCount(count);    // Обновляем количество
    fetchUsers(count);      // Загружаем новое количество
  };

  // Закрытие модального окна
  const closeModal = () => {
    setSelectedUser(null);
  };

  return (
    <div className="users-page">
      <h1>👥 Random Users API</h1>
      
      {/* Панель управления */}
      <div className="controls">
        <button onClick={handleRefresh}>
          🔄 Refresh Users
        </button>
        <button onClick={() => handleChangeCount(3)}>
          Show 3 Users
        </button>
        <button onClick={() => handleChangeCount(6)}>
          Show 6 Users
        </button>
        <button onClick={() => handleChangeCount(9)}>
          Show 9 Users
        </button>
      </div>

      {/* Сообщение об ошибке */}
      {error && <div className="error">{error}</div>}

      {/* Индикатор загрузки */}
      {loading && <div className="loading">Loading users...</div>}

      {/* Сетка с карточками пользователей */}
      {!loading && !error && (
        <div className="users-grid">
          {users.map((user) => (
            <UserCard 
              key={user.login.uuid} 
              user={user} 
              onClick={setSelectedUser}
            />
          ))}
        </div>
      )}

      {/* Модальное окно с деталями пользователя */}
      {selectedUser && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>
              ×
            </button>
            <img 
              src={selectedUser.picture.large} 
              alt={`${selectedUser.name.first} ${selectedUser.name.last}`} 
            />
            <h2>{selectedUser.name.first} {selectedUser.name.last}</h2>
            <p>📧 {selectedUser.email}</p>
            <p>📱 {selectedUser.phone}</p>
            <p>
              📍 {selectedUser.location.street.number} {selectedUser.location.street.name}
            </p>
            <p>
              {selectedUser.location.city}, {selectedUser.location.country}
            </p>
            <p>🎂 {new Date(selectedUser.dob.date).toLocaleDateString()}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Users;
