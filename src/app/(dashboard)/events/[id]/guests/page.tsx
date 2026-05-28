import React from 'react';

export default function GuestsPage({ params }: { params: any }) {
  return (
    <div>
      <h1>Guests</h1>
      <p>Confirmed: —</p>
      <p>Declined: —</p>
      <p>Pending: —</p>
      <button>Export CSV</button>
    </div>
  );
}
