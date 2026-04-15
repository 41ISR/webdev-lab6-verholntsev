import React from 'react';

// Компонент для отображения одного пользователя
function UserCard({ user, onClick }) {
  return (
    // При клике на карточку вызывается функция onClick
    <div className="user-card" onClick={() => onClick(user)}>
      {/* Аватар пользователя */}
      <img 
        src={user.picture.medium} 
        alt={`${user.name.first} ${user.name.last}`}
        className="user-avatar"
      />
      
      {/* Имя пользователя */}
      <h3>{user.name.first} {user.name.last}</h3>
      
      {/* Email */}
      <p className="user-email">{user.email}</p>
      
      {/* Местоположение */}
      <p className="user-location">
        📍 {user.location.city}, {user.location.country}
      </p>
    </div>
  );
}

export default UserCard;
