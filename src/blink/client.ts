import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'boostmycom-seo-app-wnpgpjld',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_1NncAbK0gojPE-hPmfZxC-PK4ImLh01t',
  authRequired: false,
  auth: { mode: 'managed' },
})
