import React from 'react';
import { InvitationData } from '../../domain/value-objects/invitation-data';

export default function QuinceaneraTemplate(data: InvitationData) {
  return (
    <div>
      <h1>{data.event.title}</h1>
      <p>{data.hosts.message}</p>
    </div>
  );
}
