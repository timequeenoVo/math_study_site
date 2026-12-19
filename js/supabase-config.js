/**
 * Supabase 连接配置
 * 请从 Supabase Dashboard -> Project Settings -> API 获取以下两项并填入；
 * 也可以直接在网站侧边栏「登录 / 云同步 -> Supabase 配置」界面中填写保存（免改代码）。
 *
 * 注意：此处仅填写公开的 anon / public key，绝对不要在前端填写 service_role key！
 * 所有数据读写权限已通过 supabase/schema.sql 中的 user_id + RLS 严格隔离。
 */
window.SUPABASE_CONFIG = {
  url: '',      // 例如: 'https://xxxxxxxxxxxx.supabase.co'
  anonKey: ''   // 例如: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};
