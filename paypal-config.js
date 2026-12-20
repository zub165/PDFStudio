/**
 * PDF Studio web paywall settings.
 * Owner emails one of `unlockCodes` to a buyer after the PayPal payment arrives.
 * Redeploy after editing: DEPLOY_WEB_APP=0 ./website/deploy-web.sh
 */
window.PDFSTUDIO_PAYPAL = {
  appName: 'PDF Studio (Web)',
  priceLabel: '$4.99 USD',
  currency: 'USD',
  amount: '4.99',

  paypalMeUrl: 'https://paypal.me/innovatorgeneration/4.99',
  clientId: '',

  unlockCodes: [
    'PDFS-BE51-C2F3',
    'PDFS-9EB9-F0EE',
    'PDFS-C594-2E0E',
    'PDFS-7164-DFCC',
    'PDFS-7629-CE8C',
  ],

  /** Shared Innovators Generation admin login (same owner account as Adhan). */
  adminLoginUrl: 'https://api.mywaitime.com/adhan-api/v1/admin/login/',

  contactEmail: 'zub165@yahoo.com',
  storageKey: 'pdfstudio_web_paid_v1',
  appPath: '/PDFStudio/app/',
};
