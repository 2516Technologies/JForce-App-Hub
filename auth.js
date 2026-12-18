/* Shared sign-in helpers. The publishable key is meant to be public; data is protected by row-level security. */
(function(){
  if(!window.supabase)return;
  var hash=location.hash;
  var client=window.supabase.createClient('https://gtfdkicrjjeyibfialcy.supabase.co','sb_publishable_K0z95zT2OUp63r3GcIS4-w_N2wORP4I',
    {auth:{storageKey:'jf-portal-auth',flowType:'implicit'}});
  window.jf={
    client:client,
    recovery:hash.indexOf('type=recovery')>-1,
    linkError:hash.indexOf('error_code=')>-1,
    /* The signed-in person's portal profile, or null. */
    profile:async function(){
      var s=(await client.auth.getSession()).data.session;
      if(!s)return null;
      var r=await client.from('portal_profiles').select('first_name,last_name,role,worker_type').eq('id',s.user.id).maybeSingle();
      return r.error?null:r.data;
    },
    signOut:function(){return client.auth.signOut({scope:'local'})}
  };
})();
