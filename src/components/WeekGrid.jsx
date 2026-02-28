import React, { useRef, useEffect } from 'react';
import {
    format,
    addWeeks,
    subWeeks,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameDay,
    addDays,
    setHours,
    setMinutes
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './WeekGrid.css';

const WeekGrid = ({ currentDate, setCurrentDate, events = [], onEventClick }) => {
    const scrollRef = useRef(null);

    const nextWeek = () => setCurrentDate(addWeeks(currentDate, 1));
    const prevWeek = () => setCurrentDate(subWeeks(currentDate, 1));
    const today = () => setCurrentDate(new Date());

    const startDate = startOfWeek(currentDate, { weekStartsOn: 1 });
    const endDate = endOfWeek(currentDate, { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: startDate, end: endDate });
    const hours = Array.from({ length: 24 }, (_, i) => i);

    // Scroll to 8 AM on mount
    useEffect(() => {
        if (scrollRef.current) {
            // Approximate calculation: 60px per hour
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
            height: `${Math.max(20, height)}px` // min height to be readable
        };
    };

    return (
        <div className="week-grid-container">
            <div className="grid-header-actions">
                <div className="nav-buttons">
                    <button onClick={today} className="today-btn">Today</button>
                    <div className="arrows">
                        <button onClick={prevWeek} className="icon-btn"><ChevronLeft size={20} /></button>
                        <button onClick={nextWeek} className="icon-btn"><ChevronRight size={20} /></button>
                    </div>
                </div>
                <h2 className="current-month-title">
                    {format(startDate, 'MMMM')} {format(startDate, 'yyyy') !== format(endDate, 'yyyy') ? format(startDate, 'yyyy') : ''}
                    {format(startDate, 'MMMM') !== format(endDate, 'MMMM') ? ` - ${format(endDate, 'MMMM')}` : ''} {format(endDate, 'yyyy')}
                </h2>
            </div>

            <div className="week-grid-layout">
                <div className="week-header">
                    <div className="time-col-header"></div> {/* Empty corner */}
                    <div className="days-row">
                        {days.map(day => {
                            const isToday = isSameDay(day, new Date());
                            return (
                                <div className={`day-header-cell ${isToday ? 'today' : ''}`} key={day.toString()}>
                                    <span className="day-name">{format(day, 'EEE')}</span>
                                    <div className="day-number-circle">{format(day, 'd')}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="week-body" ref={scrollRef}>
                    <div className="time-column">
                        {hours.map(hour => (
                            <div className="time-cell" key={`time-${hour}`}>
                                {hour === 0 ? '' : `${hour}:00`}
                            </div>
                        ))}
                    </div>

                    <div className="days-column-container">
                        {/* Background horizontal lines for hours */}
                        <div className="hour-lines-bg">
                            {hours.map(hour => <div className="hour-line" key={`line-${hour}`}></div>)}
                        </div>

                        {/* Vertical day columns */}
                        {days.map(day => {
                            const dayEvents = events.filter(e => isSameDay(e.date, day));

                            return (
                                <div className="day-column" key={`col-${day.toString()}`}>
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
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeekGrid;
