import React from 'react';

export default function InvitationBuilderPage({ params }: { params: any }) {
  return (
    <div>
      <h1>Invitation Builder</h1>
      <p>Event: {params.id}</p>
    </div>
  );
}
