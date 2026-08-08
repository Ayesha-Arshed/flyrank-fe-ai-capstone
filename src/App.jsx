import SettingsForm from './components/SettingsForm/SettingsForm';
import './App.css';

function App() {
  const handleFormSubmit = (data) => {
    console.log('Settings submitted:', data);
    alert(`Settings saved successfully for ${data.fullName}!`);
  };

  return (
    <div className="app-container">
      <SettingsForm onSubmit={handleFormSubmit} />
    </div>
  );
}

export default App;
