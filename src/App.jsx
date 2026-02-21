import React, { useState } from 'react';
import { Calendar as CalendarIcon, Settings, Menu, Plus } from 'lucide-react';
import MonthGrid from './components/MonthGrid';
import WeekGrid from './components/WeekGrid';
import DayGrid from './components/DayGrid';
import './App.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('Month'); // 'Day', 'Week', 'Month'

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'} `}>
        <div className="sidebar-header">
          <div className="logo-container">
            <CalendarIcon className="logo-icon" size={24} />
            {isSidebarOpen && <span className="logo-text">uCal</span>}
          </div>
          <button
            className="icon-button toggle-sidebar"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            title="Toggle Sidebar"
          >
            <Menu size={20} />
          </button>
        </div>

        <div className="sidebar-content">
          <button className="create-event-btn">
            <Plus size={20} />
            {isSidebarOpen && <span>New Event</span>}
          </button>

          <nav className="sidebar-nav">
            <div className="nav-group">
              <div className="nav-item active">
                <CalendarIcon size={18} />
                {isSidebarOpen && <span>My Calendar</span>}
              </div>
            </div>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="nav-item">
            <Settings size={18} />
            {isSidebarOpen && <span>Settings</span>}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-header">
          <div className="header-left">
            <h2>{/* MonthTitle managed inside Grid */}</h2>
          </div>
          <div className="header-right">
            <div className="view-selector">
              <button
                className={`view-btn ${view === 'Day' ? 'active' : ''}`}
                onClick={() => setView('Day')}
              >Day</button>
              <button
                className={`view-btn ${view === 'Week' ? 'active' : ''}`}
                onClick={() => setView('Week')}
              >Week</button>
              <button
                className={`view-btn ${view === 'Month' ? 'active' : ''}`}
                onClick={() => setView('Month')}
              >Month</button>
            </div>
          </div>
        </header>

        <div className="calendar-container">
          {view === 'Month' && <MonthGrid currentDate={currentDate} setCurrentDate={setCurrentDate} />}
          {view === 'Week' && <WeekGrid currentDate={currentDate} setCurrentDate={setCurrentDate} />}
          {view === 'Day' && <DayGrid currentDate={currentDate} setCurrentDate={setCurrentDate} />}
        </div>
      </main>
    </div>
  );
}

export default App;
