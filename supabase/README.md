# Supabase 账号登录与 RLS 权限隔离配置指南

本学习网站已完整接入 **Supabase Auth（邮箱密码注册/登录）** 与 **云端实时同步**，所有数据表均强制包含 `user_id` 字段并启用 **Row Level Security (RLS)** 策略，确保每个用户只能读写自己的学习记录。

## 1. 创建数据库表与 RLS 策略

1. 打开 [Supabase Dashboard](https://supabase.com/dashboard) 创建（或选择）你的项目。
2. 在左侧菜单进入 **SQL Editor**，将 [`schema.sql`](./schema.sql) 全部内容粘贴并点击 **Run** 执行。
3. 执行后将自动创建以下 5 张带 `user_id` + 强制 RLS 的数据表（并撤销 `anon` 未登录角色的读写权限）：
   - `public.user_profiles`：用户资料与深浅色主题偏好
   - `public.problem_records`：每道题的刷题状态（已掌握/待复习）、收藏、个人笔记
   - `public.knowledge_progress`：《数学 I & II》知识点掌握进度
   - `public.roadmap_progress`：四阶段备考路线图勾选进度
   - `public.study_sessions`：刷题计时记录

## 2. 填写 Supabase 项目连接信息（任选一种方式）

在 Supabase Dashboard 进入 **Project Settings → API**，复制 `Project URL` 和 `anon / public` Key：

- **方式 A（推荐，直接写入配置文件）**：打开 `../js/supabase-config.js`，填入 `url` 和 `anonKey`。
- **方式 B（免改代码，网页内直接配置）**：打开网站点击左侧边栏 **「登录 / 同步」 → 「Supabase 配置」** 标签页，直接粘贴 Project URL 与 Anon Key 保存即可。

> **开发测试提示**：如果想注册后免邮件验证直接登录，可在 Supabase Dashboard 的 **Authentication → Providers → Email** 中关闭 `Confirm email`。

## 3. 安全隔离机制说明

- **数据库层强制隔离**：所有表启用 `ENABLE ROW LEVEL SECURITY` 与 `FORCE ROW LEVEL SECURITY`，并配置 `SELECT / INSERT / UPDATE / DELETE` 四类策略，全部校验 `(SELECT auth.uid()) = user_id`。
- **禁止未登录访问**：`REVOKE ALL ... FROM anon`，未登录请求无法读写任何云端表。
- **前端本地缓存隔离**：登录账号后本地缓存按 `user_id` 独立分桶存储，退出登录或切换账号不会串数据。
