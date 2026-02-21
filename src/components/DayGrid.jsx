import React, { useRef, useEffect } from 'react';
import {
    format,
    addDays,
    subDays,
    isSameDay
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './DayGrid.css'; // We can reuse most of WeekGrid css but let's separate

const DayGrid = ({ currentDate, setCurrentDate }) => {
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
                            {/* Mock events for Today only, to demonstrate */}
                            {isToday && (
                                <>
                                    <div className="week-event blue" style={{ top: '600px', height: '60px' }}>
                                        <div className="event-time">10:00 - 11:00</div>
                                        <div className="event-title">Team Sync</div>
                                    </div>
                                    <div className="week-event purple" style={{ top: '870px', height: '90px' }}>
                                        <div className="event-time">14:30 - 16:00</div>
                                        <div className="event-title">Project Review</div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DayGrid;
