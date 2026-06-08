import { useEffect, useState } from 'react';

function Reviews() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    // Запит даних з сервера 
    fetch('https://jsonplaceholder.typicode.com/posts/21/comments') // Замініть 1 на ваш номер
      .then((response) => response.json()) // Розпарсити JSON [cite: 20]
      .then((data) => setComments(data))   // Зберегти в стан [cite: 136]
      .catch((error) => console.error('Помилка:', error)); // Обробка помилок [cite: 21]
  }, []);

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Відгуки роботодавців</h2>
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold">{comment.name}</h3>
            <p className="text-gray-600 text-sm">{comment.email}</p>
            <p className="mt-2">{comment.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;