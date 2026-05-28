# 丘钛科技 SRM 系统演示

基于 Cloudflare Pages 部署的企业内部系统演示网站。

## 功能演示

- 登录页面（演示账号: admin / admin123）
- 数据仪表盘
- 采购订单列表
- 供应商分布统计

## 本地开发

```bash
# 方式一：Python 简易服务器
python -m http.server 8080

# 方式二：使用 VS Code Live Server 扩展
# 右键 index.html -> Open with Live Server
```

访问 http://localhost:8080

## Cloudflare Pages 部署

### 方式一：GitHub 集成部署

1. 将代码推送到 GitHub 仓库
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. 进入 **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
4. 关联你的 GitHub 仓库
5. 设置构建设置（保持默认即可，纯静态项目）：
   - **Build command**: (留空)
   - **Build output directory**: `/`
6. 点击 **Deploy site**
7. 获得 `.pages.dev` 域名访问

### 方式二：直接上传

1. 进入 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. **Workers & Pages** → **Create application** → **Pages** → **Direct Upload**
3. 上传本项目文件（确保 `index.html` 在根目录）
4. 完成部署

## 项目结构

```
cloudfare-demo/
├── index.html          # 登录页面
├── dashboard.html      # 仪表盘页面
├── css/
│   └── style.css      # 样式文件
├── js/
│   └── app.js         # 交互逻辑
└── README.md
```

## 技术栈

- HTML5 + CSS3 + JavaScript (原生)
- Cloudflare Pages (部署托管)

## 注意事项

- 登录验证数据存储在 `sessionStorage`，仅用于演示
- 仪表盘数据为模拟数据
- 生产环境请使用真实的后端 API