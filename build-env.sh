#!/usr/bin/env sh
# 用于 Vercel / Netlify / Cloudflare Pages 部署时的 Build Command: sh build-env.sh
# 自动读取环境变量 SUPABASE_URL 和 SUPABASE_ANON_KEY 写入 js/supabase-config.js

set -e

URL="${SUPABASE_URL:-${NEXT_PUBLIC_SUPABASE_URL:-${VITE_SUPABASE_URL:-}}}"
KEY="${SUPABASE_ANON_KEY:-${NEXT_PUBLIC_SUPABASE_ANON_KEY:-${VITE_SUPABASE_ANON_KEY:-}}}"

cat > js/supabase-config.js <<EOF
window.SUPABASE_CONFIG = {
  url: '${URL}',
  anonKey: '${KEY}'
};
EOF

echo "Generated js/supabase-config.js from environment variables."
