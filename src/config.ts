/* ============================================================================
   QABIL WEBSITE SETTINGS

   This is the only file you need to edit at launch.

   - Put each value between the quotes, then save and publish the site again.
   - Leave a value empty ('') if you don't have it yet. The website hides
     empty contact and social items, and never shows a broken link.
   ========================================================================== */

export const config = {
  // ---- App store links -----------------------------------------------------
  // Empty:  buttons say "Coming soon on ..." and open a friendly message.
  // Filled: buttons say "Get it on Google Play" / "Download on the App Store"
  //         and open the store in a new tab. All text updates by itself.

  // Example: 'https://play.google.com/store/apps/details?id=YOUR.APP.ID'
  playStoreUrl: '',

  // Example: 'https://apps.apple.com/app/idYOUR_APP_NUMBER'
  appStoreUrl: '',

  // ---- Website address -----------------------------------------------------
  // The final address of this website. Fill this in before you publish.
  // Google, the sitemap and WhatsApp/Facebook link previews need it.
  // Example: 'https://www.your-domain.com'
  siteUrl: '',

  // ---- Contact -------------------------------------------------------------
  // Shown in the footer and on the "Delete your account" page.

  // Example: 'help@your-domain.com'
  contactEmail: '',

  // With the country code. Example: '+92 300 0000000'
  whatsappNumber: '',

  // ---- Social pages --------------------------------------------------------
  // Full links, such as 'https://www.facebook.com/your-page'
  social: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: '',
    linkedin: '',
    x: '',
  },

  // ---- "Notify me at launch" -----------------------------------------------
  // The address of a form service, such as Formspree. When this is filled in,
  // the "Launching soon" message also asks for an email address.
  // The form sends one field called "email". The service must accept forms
  // sent from other websites (Formspree does; Google Forms does not).
  // Example: 'https://formspree.io/f/YOUR_FORM_ID'
  notifyFormUrl: '',
};
