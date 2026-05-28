import React from 'react';

export default function EventDetailPage({ params }: { params: any }) {
  return (
    <div>
      <h1>Event Details</h1>
      <p>ID: {params.id}</p>
    </div>
  );
}
