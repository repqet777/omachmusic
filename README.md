# Omach 欧玛奇 · 音乐厂牌官网

Next.js 15 + Tailwind CSS，适合部署到 **Vercel** 或自建 Node。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开：**http://localhost:3000**

## 部署到 Vercel（推荐）

1. **上传到 GitHub**  
   - 在项目根目录执行：  
     `git init` → 添加所有文件 → `git commit` → 在 GitHub 新建仓库 → `git remote add origin <你的仓库地址>` → `git push -u origin main`
   - 根目录已整理：只有 Next.js 相关文件 + `legacy/`（旧版静态站备份），不会把 `node_modules`、`.next` 推上去（已加入 `.gitignore`）。

2. **在 Vercel 部署**  
   - 打开 [vercel.com](https://vercel.com) → 用 GitHub 登录 → **Add New Project** → 选择刚推送的仓库。  
   - **Framework Preset** 选 **Next.js**（一般会自动识别）。  
   - **Build Command**：`npm run build`（默认即可）。  
   - **Output Directory**：留空（Next.js 默认）。  
   - 点击 **Deploy**，等构建完成即可获得一个 `xxx.vercel.app` 的网址。

3. **若构建报错**  
   - 在 Vercel 项目 **Settings → General** 里将 **Node.js Version** 设为 **20**。  
   - 确认仓库根目录有 `package.json`、`next.config.ts`、`src/`、`public/`，且没有把 `legacy/` 从仓库里删掉导致路径问题（保留 `legacy/` 不影响 Next 构建）。

## 项目结构（根目录）

| 路径 | 说明 |
|------|------|
| `src/app/` | 页面与路由（首页、发行试听页） |
| `src/components/` | 组件（播放器、合作表单、曲目链接等） |
| `src/data/releases.ts` | 作品与曲目数据（可改链接、embed） |
| `src/config/site.ts` | 站点配置（如联系邮箱） |
| `public/images/` | 静态图片（封面等），对应 `/images/xxx.jpg` |
| `legacy/` | 旧版静态站备份（index.html、css、js 等），仅作保留 |

## 常用修改

- **作品/曲目链接、专辑介绍**：编辑 `src/data/releases.ts`。  
- **底部播放器**：同一文件里为每张专辑填 `embedCn`（网易云外链）、`embedEn`（Spotify embed）。  
- **合作表单收件邮箱**：编辑 `src/config/site.ts` 中的 `contactEmail`。

---

**技术栈**：Next.js 15 · React 19 · Tailwind CSS · TypeScript
