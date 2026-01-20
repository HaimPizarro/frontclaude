// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  msalConfig: {
    auth: {
      clientId: '68a49075-df07-4691-9394-d7d9c39594be',
      authority: 'https://login.microsoftonline.com/ca4eda12-2ed4-4954-b0f2-84f45fa724f4',
    },
  },
  apiConfig: {
    scopes: ['api://68a49075-df07-4691-9394-d7d9c39594be/access_as_user'],
    uri: 'http://localhost:8080/mensaje',
  },
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
