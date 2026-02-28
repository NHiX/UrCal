import React from 'react';
import {
    format,
    addMonths,
    subMonths,
    startOfWeek,
    endOfWeek,
    startOfMonth,
    endOfMonth,
    isSameMonth,
    isSameDay,
    eachDayOfInterval,
    addDays
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './MonthGrid.css';

const MonthGrid = ({ currentDate, setCurrentDate, events = [], onEventClick }) => {
    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
    const today = () => setCurrentDate(new Date());

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const dateFormat = "d";
    const days = eachDayOfInterval({ start: startDate, end: endDate });

    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
        <div className="month-grid-container">
            {/* Mini header for the grid itself if needed, but we rely on App's Header */}
            <div className="grid-header-actions">
                <div className="nav-buttons">
                    <button onClick={today} className="today-btn">Today</button>
                    <div className="arrows">
                        <button onClick={prevMonth} className="icon-btn"><ChevronLeft size={20} /></button>
                        <button onClick={nextMonth} className="icon-btn"><ChevronRight size={20} /></button>
                    </div>
                </div>
                <h2 className="current-month-title">{format(currentDate, "MMMM yyyy")}</h2>
            </div>

            <div className="calendar-grid">
                {/* Days of week header */}
                <div className="days-header">
                    {weekDays.map((day, i) => (
                        <div className="day-name" key={i}>{day}</div>
                    ))}
                </div>

                {/* Days Grid */}
                <div className="days-body">
                    {days.map((day, i) => {
                        const isToday = isSameDay(day, new Date());
                        const isCurrentMonth = isSameMonth(day, monthStart);

                        // Filter events for this day
                        const dayEvents = events.filter(e => isSameDay(e.date, day));

                        return (
                            <div
                                className={`day-cell ${!isCurrentMonth ? 'disabled' : ''} ${isToday ? 'today' : ''}`}
                                key={day.toString()}
                            >
                                <div className="day-number-container">
                                    <span className="day-number">{format(day, dateFormat)}</span>
                                </div>
                                <div className="day-events">
                                    {/* Render actual events */}
                                    {dayEvents.map(evt => (
                                        <div
                                            key={evt.id}
                                            className={`event-item ${evt.color}`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if (onEventClick) onEventClick(evt);
                                            }}
                                        >
                                            {evt.startTime} {evt.title}
                                        </div>
                                    ))}

                                    {/* Keep some mock events just for fun if it's strictly empty today to show it's working initially, but let's remove them to see actual user events */}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default MonthGrid;
