/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_CONTACT_ENDPOINT?: string;
  readonly VITE_CONTACT_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
