import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Settings, Menu, Plus } from 'lucide-react';
import MonthGrid from './components/MonthGrid';
import WeekGrid from './components/WeekGrid';
import DayGrid from './components/DayGrid';
import EventModal from './components/EventModal';
import './App.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('Month'); // 'Day', 'Week', 'Month'

  // Events and Modal State
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('urcal_events');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Convert string dates back to Date objects
        return parsed.map(e => ({ ...e, date: new Date(e.date) }));
      } catch (err) {
        console.error("Failed to parse events from local storage", err);
        return [];
      }
    }
    return [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    localStorage.setItem('urcal_events', JSON.stringify(events));
  }, [events]);

  const handleSaveEvent = (savedEvent) => {
    if (editingEvent) {
      setEvents(events.map(e => e.id === savedEvent.id ? savedEvent : e));
    } else {
      setEvents([...events, savedEvent]);
    }
  };

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
    setIsModalOpen(false);
    setEditingEvent(null);
  };

  const handleEventClick = (event) => {
    setEditingEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEvent(null);
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'} `}>
        <div className="sidebar-header">
          <div className="logo-container">
            <CalendarIcon className="logo-icon" size={24} />
            {isSidebarOpen && <span className="logo-text">UrCal</span>}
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
          <button className="create-event-btn" onClick={() => { setEditingEvent(null); setIsModalOpen(true); }}>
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
          {view === 'Month' && <MonthGrid currentDate={currentDate} setCurrentDate={setCurrentDate} events={events} onEventClick={handleEventClick} />}
          {view === 'Week' && <WeekGrid currentDate={currentDate} setCurrentDate={setCurrentDate} events={events} onEventClick={handleEventClick} />}
          {view === 'Day' && <DayGrid currentDate={currentDate} setCurrentDate={setCurrentDate} events={events} onEventClick={handleEventClick} />}
        </div>
      </main>

      <EventModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        initialDate={currentDate}
        initialEvent={editingEvent}
      />
    </div>
  );
}

export default App;
