export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:7240/api',
  endpoints: {
    auth: {
      register: 'auth/register',   // POST
      login: 'auth/login'          // POST
    },
    comment: {
      add: 'comment/comment',      // POST
      getByTicketId: (ticketId: string) => `comment/${ticketId}` // GET
    },
    employee: {
      closeTicket: 'employee/Close-ticket' // POST
    },
    manager: {
      assignTicket: 'manager/assign-ticket', // POST
      statistics: 'manager/Statistics'       // GET
    },
    tickets: {
      create: 'tickets/CreateTicket',        // POST
      filter: 'tickets/filter',              // POST
      uploadAttachment: (ticketId: string) => `tickets/${ticketId}/attachments` // POST
    }
  }
};
