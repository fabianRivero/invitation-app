export interface EmailAdapter {
  sendEmail(to: string, subject: string, body: string): Promise<void>;
}

export class EmailAdapterStub implements EmailAdapter {
  async sendEmail(to: string, subject: string, body: string): Promise<void> {
    // Stub implementation: do nothing (no-op)
    console.log(`[Email Stub] Sending email to ${to} with subject "${subject}"`);
  }
}
