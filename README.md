# SWUFE30 新生入学助手 2.0 源码说明

## 1. 产品与代码

学生从首页选择学生端进入，使用入学清单、校园地图、常用语、图文指引和资料问答。学生个人日期、进度与聊天保存在当前浏览器中。

辅导员从首页选择辅导员入口，登录后上传资料。上传资料成功后，学生可以直接查询。辅导员页面支持修改密码。

本交付包含 Python、JavaScript、HTML、CSS 源码以及本说明。前端静态图片和知识库来源资料需要在运行环境中另行配置，配置方法见第 6 节。

## 2. 源码目录

```text
SWUFE30-2.0/
├── README.md
├── server/
│   ├── __init__.py
│   ├── main.py              FastAPI 应用入口
│   ├── config.py            环境变量与路径
│   ├── auth.py              密码、JWT 和身份校验
│   ├── db.py                SQLite 连接及初始化
│   ├── models.py            数据模型
│   ├── seed.py              账号及预置内容初始化
│   ├── content.py           预置任务、地点和双语内容
│   ├── pipeline.py          问答处理
│   ├── search.py            FAQ 匹配
│   ├── library.py           资料入库及文字、图片处理
│   ├── privacy.py           指定来源截图的脱敏规则
│   └── routes/
│       ├── __init__.py
│       ├── auth.py          辅导员登录、退出和改密
│       ├── tasks.py         学生任务接口
│       ├── content.py       地点、短语及指引接口
│       ├── ask.py           问答接口
│       └── documents.py     资料上传和文件读取
└── web/
    ├── index.html
    ├── app.js
    ├── api.js
    ├── brand.js
    ├── data.js
    ├── styles.css
    ├── console.css
    └── review/
        ├── index.html
        └── review.js
```

server 中另保留 guard.py、rag.py 和 schemas.py 等源码模块。应用当前的路由挂载及实际调用链以 main.py、pipeline.py 为准。

## 3. 运行条件

建议使用 Python 3.11 或 3.12。前端由 Python 服务直接提供页面。Windows、Linux 和 macOS 均可按 Python 方式启动。

数据库采用 SQLite。程序启动时会在可写的数据目录中创建数据库和资料库。问答使用本地资料检索。

以下命令均在解压后的 SWUFE30-2.0 根目录执行。

## 4. Windows 安装及启动

### 4.1 检查 Python

```powershell
python --version
```

Windows 若使用 py 命令管理 Python，可使用 py -3.12 创建虚拟环境。

### 4.2 创建环境

```powershell
python -m venv .venv
```

### 4.3 安装依赖

```powershell
.\.venv\Scripts\python.exe -m pip install "fastapi>=0.115,<0.120" "uvicorn>=0.30,<0.35" "sqlalchemy>=2.0,<2.1" "pydantic>=2.7" "bcrypt>=4.1,<5" "PyJWT>=2.8" "python-multipart>=0.0.9" "httpx>=0.27,<0.29" "pypdf>=4.2" "python-docx>=1.1" "python-dotenv>=1.0" "pypdfium2>=4.30" "pillow>=10" "openpyxl>=3.1"
```

### 4.4 启动服务

```powershell
.\.venv\Scripts\python.exe -m uvicorn server.main:app --host 127.0.0.1 --port 8000
```

等待终端出现 Application startup complete，再用浏览器访问 http://127.0.0.1:8000/ 。终端按 Ctrl+C 停止服务。

虚拟环境中的 Python 直接通过路径调用即可。

## 5. Linux / macOS 安装及启动

```bash
python3 -m venv .venv
.venv/bin/python -m pip install "fastapi>=0.115,<0.120" "uvicorn>=0.30,<0.35" "sqlalchemy>=2.0,<2.1" "pydantic>=2.7" "bcrypt>=4.1,<5" "PyJWT>=2.8" "python-multipart>=0.0.9" "httpx>=0.27,<0.29" "pypdf>=4.2" "python-docx>=1.1" "python-dotenv>=1.0" "pypdfium2>=4.30" "pillow>=10" "openpyxl>=3.1"
.venv/bin/python -m uvicorn server.main:app --host 127.0.0.1 --port 8000
```

Linux 若提示缺少 venv 支持，先安装当前 Python 对应的系统包。首次安装依赖需要网络连接。

## 6. 配置知识资料和前端图片

### 6.1 知识库来源

在项目根目录下创建 reference 文件夹，把要导入的资料放入其中。可以按主题建立子目录。启动时程序会递归读取资料，按文件内容哈希去重并解析。

辅导员也可以在运行后通过页面上传。新上传资料直接入库。

支持的格式为 PDF、DOCX、XLSX、PNG、JPG、JPEG、WEBP、TXT 和 Markdown。

- 单个文件最多 25 MB。
- PDF 最多 120 页。
- Word、Excel 压缩内容的总解压大小最多 100 MB。
- TXT 和 Markdown 使用 UTF-8 编码。
- 纯图片应使用能体现资料主题的文件名。

页面图片、索引和处理后的源文件会生成到数据目录中的 library 子目录。

### 6.2 地图和图文素材

前端图片引用位于 web/app.js、web/data.js 和服务端 server/content.py 中。完整恢复原有地图与图文指引时，需要按源码引用的名称提供素材。

主要位置包括 web/map.png、web/map-guanghua.webp 以及 web/guides/ 下的操作图片。缺少对应素材时，相关地图或指引图片会显示失败，但已配置的文字内容及资料上传接口仍可使用。

### 6.3 资料更新

通过辅导员页面新增资料后，可以在学生端提问验证。修改 reference 来源文件后，需要重启应用重新导入。

内容相同的文件会合并。内容变化的文件作为另一份资料入库，维护人员需核对旧资料是否仍适用。当前上传页面提供上传和资料列表，替换、下架及删除需要维护人员处理。

### 6.4 截图中的个人信息

privacy.py 为指定的成绩单来源文件定义了遮盖位置。library.py 根据原件内容哈希选择是否应用该规则。其他来源文件应在上传前准备为可公开的内容。

## 7. 页面地址与账号

| 用途 | 默认地址 |
|---|---|
| 首页与学生端 | http://127.0.0.1:8000/ |
| 辅导员端 | http://127.0.0.1:8000/review/ |
| 健康检查 | http://127.0.0.1:8000/health |
| API 文档 | http://127.0.0.1:8000/docs |

全新数据目录且未设置账号环境变量时，程序创建本地演示辅导员账号。

| 项目 | 值 |
|---|---|
| 用户名 | 辅导员1 |
| 初始密码 | Swufe30@2026 |

辅导员登录后可通过修改密码表单更新密码。新密码为 10–72 字节。

COUNSELOR_USERNAME 和 COUNSELOR_PASSWORD 仅用于全新数据目录首次创建账号。已有账号以数据库中保存的值为准。

## 8. 环境变量

可以通过系统环境变量设置，也可以在项目根目录创建 UTF-8 编码的 .env 文件。

```dotenv
JWT_SECRET=填写随机长字符串
COUNSELOR_USERNAME=填写辅导员用户名
COUNSELOR_PASSWORD=填写初始密码
COOKIE_SECURE=false
```

| 变量 | 用途 |
|---|---|
| JWT_SECRET | 签名辅导员登录会话 |
| COUNSELOR_USERNAME | 首次建号的用户名 |
| COUNSELOR_PASSWORD | 首次建号的初始密码 |
| COOKIE_SECURE | HTTP 访问设置 false，HTTPS 访问设置 true |
| SWUFE_DATA_DIR | 指定数据库和资料库目录 |

JWT_SECRET 可以用 Python 的 secrets.token_urlsafe 生成。

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

生产环境应设置专用账号密码及 JWT_SECRET。已有进程环境变量优先于 .env，修改配置后需重启进程。更换 JWT_SECRET 会使旧会话失效。

默认数据目录为 server/data。若指定 SWUFE_DATA_DIR，应使用持久、可写的绝对目录。每个独立实例使用自己的数据目录。

## 9. 部署到服务器

1. 将源码目录上传到服务器。
2. 安装 Python 并按前述命令创建虚拟环境和安装依赖。
3. 配置 .env 或运行进程的环境变量。
4. 配置知识库来源及页面素材。
5. 选择空闲端口启动服务。
6. 配置进程守护、网络访问和持久目录。
7. 用浏览器实际检查学生与辅导员入口。

直接监听外部网络的启动示例。

```bash
.venv/bin/python -m uvicorn server.main:app --host 0.0.0.0 --port 8000
```

通过服务器公网 IP 加端口访问。服务器安全组、操作系统防火墙和程序监听端口需要相互对应。

使用 Nginx、Caddy 等反向代理时，可以让 Python 服务监听本机地址，由代理统一接收外部访问。代理需要覆盖页面、认证、问答、上传、资料图片及其他 API 路径。

正式域名通过 DNS 指向服务器，HTTPS 证书及续期由部署环境配置。应按域名和服务器所在地完成相应的服务商接入要求。

服务器已有其他应用时，使用独立目录、进程和端口。迁移既有数据库及上传原件前，先备份并核对内容。

## 10. 数据存储和备份

程序数据主要包括 SQLite 数据库、library 下的资料文件、manifest.json 和派生图片。

学生日期、进度及聊天保存在浏览器本地。服务端备份主要用于账号及知识库。

维护时可停止应用后复制整个数据目录，再启动服务。SQLite 伴随文件也应随整个目录一起保留。另行保存部署配置和 reference 来源。

恢复时使用匹配的代码版本，把数据复制回实际设置的 SWUFE_DATA_DIR，检查账号、资料清单、图片及问答结果。

旧版数据库中的上传记录可能来自原 documents 表。当前资料库使用 library 索引，迁移时需核对旧上传原件并通过当前导入流程纳入。

## 11. 常见问题

### Python 命令不可用

检查 Python 安装及 PATH。Windows 可使用 py -3.12 -m venv .venv，再通过虚拟环境中的 Python 继续执行。

### 缺少 Python 模块

用实际启动程序的同一个虚拟环境重新执行依赖安装命令。核对终端当前目录。

### 端口已经被占用

更换 --port 参数，并按新端口访问。服务器部署时同时核对防火墙或代理目标端口。

### 页面打开后缺少图片

检查第 6 节所列素材是否已按源码引用的路径配置。问答中的资料图片由服务端解析生成，也需要相应来源资料已入库。

### 双击 HTML 后功能不完整

启动 Python 服务后，通过服务地址进入页面，使浏览器可以正常调用后端 API。

### 其他电脑无法访问

127.0.0.1 指向访问者自己的电脑。外部访问需要服务器公网地址、允许外部访问的监听地址、端口和网络规则。

### 登录后仍显示未登录

核对 COOKIE_SECURE 与实际 HTTP / HTTPS 协议，并检查浏览器站点 Cookie 和反向代理配置。

### 修改配置后密码没有改变

初始账号配置用于首次建号。已有账号通过辅导员页面修改密码。

### 上传失败

检查文件格式、大小、页数、数据目录写权限及终端解析错误。旧版 DOC 和 XLS 应先转换为 DOCX、XLSX。

### 问答显示“不知道”

当前检索没有找到足够匹配依据。核对是否已经导入资料，并尝试使用明确的事项名称提问。

### 更换浏览器后进度消失

个人进度保存在浏览器本地。服务器资料库与浏览器个人状态分别保存。

## 12. 开发维护

应用入口为 server/main.py。当前挂载登录、公开任务、地点及指引、问答和资料接口。

前端入口为 web/index.html，主界面交互位于 web/app.js。辅导员页面位于 web/review。前端使用同源 API 请求。

问答首先进入 pipeline.py，再调用 library.py 检索资料或 search.py 匹配预置 FAQ。资料来源或关键词不足时会拒答。模糊问法和多个主题混合可能降低检索效果。

预置内容来自 content.py，前端另有 data.js。已有数据库初始化会跳过已有种子记录，修改源码内容后应单独核对数据库更新。

部署完成后，检查 /health、学生免登录进入、辅导员登录、资料上传、图片读取及未知问题回答，并核对使用资料的适用届次和校区。

