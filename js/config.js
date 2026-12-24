/* Optional online features. Leave empty to play offline (local 2-4 players, bots, shop, profile on this device).
   To enable Google sign-in, cloud save and online multiplayer, create a free Supabase project and paste the two values
   (Project Settings -> API). See README.md. Use the "anon public" key only - never the service_role key. */
window.GAME_CONFIG={
  supabase:{
    url:"https://fxhrbquxfylsdltwxdgv.supabase.co/rest/v1/",   // e.g. "https://abcdefgh.supabase.co"
    key:"sb_publishable_Z8491RaP8p-yw_yKrLNMRg_4bfRc2gU"    // the anon public key
  }
};
