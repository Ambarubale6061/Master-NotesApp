import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

export default function ShareView(){
  const { token } = useParams();
  const [note, setNote] = useState(null);
  useEffect(() => {
    async function load(){
      const res = await api.get('/notes/shared/' + token);
      setNote(res.data.note);
    }
    load();
  }, [token]);
  if (!note) return <div className="p-8">Loading...</div>;
  return (
    <div className="max-w-3xl mx-auto p-4 bg-white rounded shadow mt-6">
      <h2 className="text-xl font-semibold">{note.title}</h2>
      <div className="mt-4" dangerouslySetInnerHTML={{__html: note.content}} />
    </div>
  );
}
