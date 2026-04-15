import React, { useState, useEffect } from 'react';

// Компонент главной страницы
function Home() {
  // Состояния компонента
  const [dogImage, setDogImage] = useState(null); // Хранит URL картинки собаки
  const [loading, setLoading] = useState(false);  // Состояние загрузки

  // Функция для получения случайной собаки из API
  const fetchRandomDog = async () => {
    setLoading(true); // Начинаем загрузку
    
    try {
      // Отправляем запрос к Dog CEO API
      const response = await fetch('https://dog.ceo/api/breeds/image/random');
      
      // Получаем данные в формате JSON
      const data = await response.json();
      
      // Сохраняем URL картинки в состояние
      setDogImage(data.message);
    } catch (error) {
      console.error('Ошибка при загрузке собаки:', error);
    } finally {
      setLoading(false); // Завершаем загрузку
    }
  };

  // useEffect запускается при первом рендере компонента
  useEffect(() => {
    fetchRandomDog(); // Загружаем первую собаку при открытии страницы
  }, []); // Пустой массив означает "запустить только один раз"

  return (
    <div className="home">
      <h1>🐕 Random Dog Generator</h1>
      <p>
        Добро пожаловать в приложение с API! 
        Нажмите на кнопку, чтобы получить случайное изображение собаки.
        Перейдите на страницу "Random Users", чтобы увидеть пользователей из Random User API.
      </p>
      
      <div className="dog-card">
        {/* Показываем индикатор загрузки */}
        {loading && <div className="loading">Loading...</div>}
        
        {/* Показываем картинку, когда загрузка завершена */}
        {dogImage && !loading && (
          <>
            <img 
              src={dogImage} 
              alt="Random dog" 
              className="dog-image" 
            />
            <br />
            <button 
              onClick={fetchRandomDog} 
              className="random-dog-btn"
            >
              🐶 Get Random Dog
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Home;
