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

const MonthGrid = ({ currentDate, setCurrentDate }) => {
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

                        return (
                            <div
                                className={`day-cell ${!isCurrentMonth ? 'disabled' : ''} ${isToday ? 'today' : ''}`}
                                key={day.toString()}
                            >
                                <div className="day-number-container">
                                    <span className="day-number">{format(day, dateFormat)}</span>
                                </div>
                                <div className="day-events">
                                    {/* Mock Events for visualization */}
                                    {isToday && (
                                        <>
                                            <div className="event-item blue">10:00 Team Sync</div>
                                            <div className="event-item purple">14:30 Project Review</div>
                                        </>
                                    )}
                                    {isSameDay(day, addDays(new Date(), 2)) && (
                                        <div className="event-item green">All day - Offsite</div>
                                    )}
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
