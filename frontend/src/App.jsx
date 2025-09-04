import React, { useState } from 'react';
import Recorder from './components/Recorder';
import RecordingList from './components/RecordingList';

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="app">
      <header className="p-4 bg-blue-600 text-white flex justify-between">
        <h1 className="text-xl font-bold">📽️ Screen Recorder</h1>
      </header>

      <main className="p-4 grid md:grid-cols-2 gap-6">
        <Recorder onUploaded={() => setRefreshKey(k => k + 1)} />
        <RecordingList
          key={refreshKey}
          refreshKey={refreshKey}
          onDeleted={() => setRefreshKey(k => k + 1)}
        />
      </main>
    </div>
  );
}
