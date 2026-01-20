export const environment = {
  production: false,
  msalConfig: {
    auth: {
      clientId: '68a49075-df07-4691-9394-d7d9c39594be',
      authority: 'https://login.microsoftonline.com/common',
    },
  },
  apiConfig: {
    scopes: ['User.Read'],
    uri: 'https://graph.microsoft.com/v1.0/me',
  },
};

