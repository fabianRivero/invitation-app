import React from 'react';

export const metadata = {
  title: 'Invitation',
  description: 'View your invitation',
  openGraph: {
    title: 'Invitation',
    description: 'You are invited!',
    type: 'website',
  },
};

export default function PublicInvitationPage({ params }: { params: any }) {
  return (
    <main>
      <p>Slug: {params.slug}</p>
    </main>
  );
}
