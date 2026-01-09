export const environment = {
  production: true,
  apiUrl: 'http://localhost:8080/api',
  fileUpload: {
    maxSizeMB: 5,
    maxSizeBytes: 5 * 1024 * 1024,
    allowedTypes: ['PDF', 'JPG', 'PNG', 'JPEG']
  },
  validationThreshold: 10000
};
