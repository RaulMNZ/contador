import React, { useState } from 'react';
import './App.css';

const CalorieTracker = () => {
  // Estados da aplicação
  const [foodItems, setFoodItems] = useState([]);
  const [dailyGoal, setDailyGoal] = useState(2000);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [tempGoal, setTempGoal] = useState(dailyGoal);

  // Calcular total de calorias consumidas
  const totalCalories = foodItems.reduce((sum, item) => sum + item.calories, 0);
  
  // Calcular calorias restantes
  const remainingCalories = dailyGoal - totalCalories;
  
  // Calcular porcentagem para a barra de progresso
  const percentage = Math.min((totalCalories / dailyGoal) * 100, 100);
  
  // Verificar se ultrapassou a meta
  const isOverGoal = totalCalories > dailyGoal;

  // Adicionar novo alimento
  const addFoodItem = (e) => {
    e.preventDefault();
    if (foodName.trim() && calories > 0) {
      const newItem = {
        id: Date.now(),
        name: foodName,
        calories: parseInt(calories),
        timestamp: new Date().toLocaleTimeString()
      };
      setFoodItems([...foodItems, newItem]);
      setFoodName('');
      setCalories('');
    }
  };

  // Remover alimento
  const removeFoodItem = (id) => {
    setFoodItems(foodItems.filter(item => item.id !== id));
  };

  // Salvar meta diária
  const saveDailyGoal = () => {
    setDailyGoal(tempGoal);
    setIsEditingGoal(false);
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        {/* Título Principal */}
        <div className="header">
          <h1 className="title">🥗 Calorie Tracker</h1>
          <p className="subtitle">Monitore sua alimentação diária de forma saudável</p>
        </div>

        {/* Layout Grid Responsivo */}
        <div className="grid-layout">
          
          {/* Coluna Esquerda - Progresso e Formulário */}
          <div className="left-column">
            
            {/* Card da Meta Diária */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">🎯 Meta Diária</h2>
                {!isEditingGoal ? (
                  <button
                    onClick={() => {
                      setTempGoal(dailyGoal);
                      setIsEditingGoal(true);
                    }}
                    className="edit-button"
                  >
                    ✏️ Editar
                  </button>
                ) : (
                  <button
                    onClick={saveDailyGoal}
                    className="save-button"
                  >
                    💾 Salvar
                  </button>
                )}
              </div>
              
              {!isEditingGoal ? (
                <p className="goal-value">{dailyGoal} kcal</p>
              ) : (
                <input
                  type="number"
                  value={tempGoal}
                  onChange={(e) => setTempGoal(parseInt(e.target.value) || 0)}
                  className="goal-input"
                  autoFocus
                />
              )}
            </div>

            {/* Card da Barra de Progresso */}
            <div className="card">
              <div className="progress-header">
                <span className="progress-label">Progresso do Dia</span>
                <span className={`progress-value ${isOverGoal ? 'over-goal' : 'under-goal'}`}>
                  {totalCalories} / {dailyGoal} kcal
                </span>
              </div>
              
              <div className="progress-bar-container">
                <div 
                  className={`progress-bar-fill ${isOverGoal ? 'over-goal-fill' : 'under-goal-fill'}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              
              <div className="progress-footer">
                <span className="progress-message">
                  {isOverGoal ? 
                    `⚠️ Excedeu em ${totalCalories - dailyGoal} kcal` : 
                    `✅ Faltam ${remainingCalories} kcal`
                  }
                </span>
                <span className="progress-percentage">
                  {Math.round(percentage)}%
                </span>
              </div>
            </div>

            {/* Card do Formulário de Adição */}
            <div className="card">
              <h2 className="card-title">➕ Adicionar Alimento</h2>
              <form onSubmit={addFoodItem} className="form">
                <div className="form-group">
                  <label className="form-label">Nome do Alimento</label>
                  <input
                    type="text"
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                    placeholder="Ex: Arroz integral, Frango grelhado..."
                    className="form-input"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Calorias (kcal)</label>
                  <input
                    type="number"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    placeholder="Ex: 250"
                    className="form-input"
                    required
                    min="1"
                  />
                </div>
                
                <button type="submit" className="submit-button">
                  ➕ Adicionar à Lista
                </button>
              </form>
            </div>
          </div>

          {/* Coluna Direita - Lista de Alimentos */}
          <div className="right-column card">
            <div className="list-header">
              <h2 className="card-title">📝 Refeições do Dia</h2>
              <span className="item-count">{foodItems.length} itens</span>
            </div>
            
            {foodItems.length === 0 ? (
              <div className="empty-state">
                <p className="empty-text">Nenhum alimento adicionado ainda</p>
                <p className="empty-subtext">Comece adicionando sua primeira refeição! 🍽️</p>
              </div>
            ) : (
              <div className="food-list">
                {foodItems.map((item) => (
                  <div key={item.id} className="food-item">
                    <div className="food-info">
                      <div className="food-name">
                        <span className="food-icon">🍽️</span>
                        <h3 className="food-title">{item.name}</h3>
                      </div>
                      <div className="food-details">
                        <span className="food-calories">{item.calories} kcal</span>
                        <span className="food-time">{item.timestamp}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFoodItem(item.id)}
                      className="remove-button"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* Resumo Final */}
            {foodItems.length > 0 && (
              <div className="summary">
                <div className="summary-item">
                  <p className="summary-label">Total Consumido</p>
                  <p className={`summary-value ${isOverGoal ? 'over-goal' : 'under-goal'}`}>
                    {totalCalories} kcal
                  </p>
                </div>
                <div className="summary-item">
                  <p className="summary-label">Calorias Restantes</p>
                  <p className={`summary-value ${remainingCalories < 0 ? 'over-goal' : ''}`}>
                    {remainingCalories} kcal
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return <CalorieTracker />;
}

export default App;