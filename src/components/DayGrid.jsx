import React, { useRef, useEffect } from 'react';
import {
    format,
    addDays,
    subDays,
    isSameDay
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './DayGrid.css'; // We can reuse most of WeekGrid css but let's separate

const DayGrid = ({ currentDate, setCurrentDate, events = [], onEventClick }) => {
    const scrollRef = useRef(null);

    const nextDay = () => setCurrentDate(addDays(currentDate, 1));
    const prevDay = () => setCurrentDate(subDays(currentDate, 1));
    const today = () => setCurrentDate(new Date());

    const hours = Array.from({ length: 24 }, (_, i) => i);
    const isToday = isSameDay(currentDate, new Date());

    // Scroll to 8 AM on mount
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = 8 * 60;
        }
    }, []);

    const getEventStyles = (evt) => {
        const [startH, startM] = evt.startTime.split(':').map(Number);
        const [endH, endM] = evt.endTime.split(':').map(Number);

        // 60px per hour
        const top = (startH + startM / 60) * 60;
        const height = ((endH + endM / 60) - (startH + startM / 60)) * 60;

        return {
            top: `${top}px`,
            height: `${Math.max(20, height)}px`
        };
    };

    const dayEvents = events.filter(e => isSameDay(e.date, currentDate));

    return (
        <div className="day-grid-container">
            <div className="grid-header-actions">
                <div className="nav-buttons">
                    <button onClick={today} className="today-btn">Today</button>
                    <div className="arrows">
                        <button onClick={prevDay} className="icon-btn"><ChevronLeft size={20} /></button>
                        <button onClick={nextDay} className="icon-btn"><ChevronRight size={20} /></button>
                    </div>
                </div>
                <h2 className="current-month-title">
                    {format(currentDate, 'MMMM d, yyyy')}
                </h2>
            </div>

            <div className="day-grid-layout">
                <div className="day-header">
                    <div className="time-col-header"></div>
                    <div className={`day-header-cell single-day ${isToday ? 'today' : ''}`}>
                        <span className="day-name">{format(currentDate, 'EEEE')}</span>
                        <div className="day-number-circle">{format(currentDate, 'd')}</div>
                    </div>
                </div>

                <div className="day-body" ref={scrollRef}>
                    <div className="time-column">
                        {hours.map(hour => (
                            <div className="time-cell" key={`time-${hour}`}>
                                {hour === 0 ? '' : `${hour}:00`}
                            </div>
                        ))}
                    </div>

                    <div className="single-day-column-container">
                        <div className="hour-lines-bg">
                            {hours.map(hour => <div className="hour-line" key={`line-${hour}`}></div>)}
                        </div>

                        <div className="day-column single">
                            {dayEvents.map(evt => (
                                <div
                                    key={evt.id}
                                    className={`week-event ${evt.color}`}
                                    style={getEventStyles(evt)}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (onEventClick) onEventClick(evt);
                                    }}
                                >
                                    <div className="event-time">{evt.startTime} - {evt.endTime}</div>
                                    <div className="event-title">{evt.title}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DayGrid;
