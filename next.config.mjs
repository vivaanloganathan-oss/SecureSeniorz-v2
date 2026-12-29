// Browser-visible configuration only. Deployment variables take precedence.
export default {
 env:{
  NEXT_PUBLIC_SUPABASE_URL:process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://orcxyvwjtgcribicoaqq.supabase.co',
  NEXT_PUBLIC_SUPABASE_ANON_KEY:process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_X-VReQMynxtxPKol-eQjGw_dLkIiE8x'
 }
}
