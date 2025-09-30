import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

export default function NoteView(){
  const { id } = useParams();
  const [note, setNote] = useState(null);
  useEffect(() => {
    async function load(){
      const res = await api.get('/notes/' + id);
      setNote(res.data.note);
    }
    load();
  }, [id]);
  if (!note) return <div className="p-8">Loading...</div>;
  return (
    <div className="max-w-3xl mx-auto p-4 bg-white rounded shadow mt-6">
      <h2 className="text-xl font-semibold">{note.title}</h2>
      <div className="mt-4" dangerouslySetInnerHTML={{__html: note.content}} />
      {note.attachments?.length > 0 && (
        <div className="mt-4">
          <h3 className="font-medium">Attachments</h3>
          <ul>
            {note.attachments.map(a => (<li key={a.filename}><a href={a.url} className="text-blue-600" target="_blank">{a.filename}</a></li>))}
          </ul>
        </div>
      )}
    </div>
  );
}
