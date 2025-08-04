// src/App.js
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import DataManager from './components/DataManager';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <header className="App-header">
          <h1>Firebase Redux Demo</h1>
          <p>Async operations: Fetch, Add, Update, Delete</p>
        </header>
        <main>
          <DataManager />
        </main>
      </div>
    </Provider>
  );
}

export default App;
