import React, { useState, useEffect } from 'react';
import { X, Clock, Calendar as CalendarIcon, Type, MapPin, Trash2 } from 'lucide-react';
import './EventModal.css';

const EventModal = ({ isOpen, onClose, onSave, onDelete, initialDate = new Date(), initialEvent = null }) => {
    const [title, setTitle] = useState('');
    const [date, setDate] = useState(initialDate.toISOString().split('T')[0]);
    const [startTime, setStartTime] = useState('09:00');
    const [endTime, setEndTime] = useState('10:00');
    const [color, setColor] = useState('blue'); // 'blue', 'purple', 'green', 'red'

    useEffect(() => {
        if (isOpen) {
            if (initialEvent) {
                setTitle(initialEvent.title);
                // Ensure date object doesn't crash if it's somehow weirdly formatted
                const d = new Date(initialEvent.date);
                setDate(!isNaN(d) ? d.toISOString().split('T')[0] : initialDate.toISOString().split('T')[0]);
                setStartTime(initialEvent.startTime);
                setEndTime(initialEvent.endTime);
                setColor(initialEvent.color);
            } else {
                setTitle('');
                setDate(initialDate.toISOString().split('T')[0]);
                setStartTime('09:00');
                setEndTime('10:00');
                setColor('blue');
            }
        }
    }, [isOpen, initialEvent, initialDate]);

    // Format current datetime for datetime-local input safely
    const formatDateTimeLocal = (d) => {
        const tzoffset = d.getTimezoneOffset() * 60000; //offset in milliseconds
        return (new Date(d - tzoffset)).toISOString().slice(0, -1);
    };

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        // We keep events format simple for now
        const newEvent = {
            id: initialEvent ? initialEvent.id : Date.now().toString(),
            title,
            date: new Date(date),
            startTime,
            endTime,
            color,
        };

        onSave(newEvent);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{initialEvent ? 'Edit Event' : 'New Event'}</h2>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {initialEvent && onDelete && (
                            <button
                                type="button"
                                className="icon-btn"
                                onClick={() => onDelete(initialEvent.id)}
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                <Trash2 size={20} />
                            </button>
                        )}
                        <button type="button" className="icon-btn close-btn" onClick={onClose}>
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="modal-body">
                    <div className="input-group">
                        <Type className="input-icon" size={18} />
                        <input
                            type="text"
                            placeholder="Event Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            autoFocus
                            className="title-input"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <CalendarIcon className="input-icon" size={18} />
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    <div className="time-row">
                        <div className="input-group time-group">
                            <Clock className="input-icon" size={18} />
                            <input
                                type="time"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                                required
                            />
                        </div>
                        <span className="time-separator">to</span>
                        <div className="input-group time-group">
                            <input
                                type="time"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="color-picker-group">
                        <label>Color</label>
                        <div className="color-options">
                            {['blue', 'purple', 'green', 'red', 'orange'].map(c => (
                                <button
                                    key={c}
                                    type="button"
                                    className={`color-bubble ${c} ${color === c ? 'selected' : ''}`}
                                    onClick={() => setColor(c)}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary" disabled={!title.trim()}>Save Event</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EventModal;
