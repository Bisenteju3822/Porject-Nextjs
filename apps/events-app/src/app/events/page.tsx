'use client';

import React, { useState, useEffect } from 'react';

type Event = {
  id: number;
  name: string;
  date: string;
};

export default function EventsPage() {
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState('');


  useEffect(() => {
    const stored = localStorage.getItem('events');
    if (stored) setEvents(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventName.trim() || !eventDate) return;

    setEvents([
      ...events,
      { id: Date.now(), name: eventName.trim(), date: eventDate }
    ]);
    setEventName('');
    setEventDate('');
  };

  const handleDelete = (id: number) => {
    setEvents(events.filter(ev => ev.id !== id));
  };

  const filteredEvents = events.filter(ev =>
    ev.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="flex flex-col items-center justify-start min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-md bg-black p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Event Manager</h1>
        {/* yeha  se form Here */}
        <form onSubmit={handleAddEvent} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Event Name"
            className="border p-2 rounded"
            value={eventName}
            onChange={e => setEventName(e.target.value)}
            required
          />
          <input
            type="date"
            className="border p-2 rounded"
            value={eventDate}
            onChange={e => setEventDate(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Add Event
          </button>
        </form>
        {/* yeha se Search Here */}
        <input
          type="text"
          placeholder="Search events..."
          className="border p-2 rounded mt-4 w-full"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {/* This is Events List */}
        <ul className="mt-6 space-y-2">
          {filteredEvents.length === 0 && (
            <li className="text-center text-gray-500">No events found.</li>
          )}
          {filteredEvents.map(ev => (
            <li key={ev.id} className="flex items-center justify-between bg-black-100 p-2 rounded">
              <span>{ev.name} – {ev.date}</span>
              <button
                className="text-white-500 hover:text-red-700 font-bold ml-2"
                onClick={() => handleDelete(ev.id)}
                aria-label="Delete event"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}