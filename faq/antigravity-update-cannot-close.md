---
title: Antigravity 升级提示「无法关闭」排查与解决
description: Windows 更新 Antigravity 时提示「无法关闭，请手动关闭后重试」，即便结束进程仍卡住。本文拆解 NSIS 安装包调用旧版卸载器报错的真实原因，提供从清理后台子进程到使用官方升级包安全替换程序目录的完整解决步骤。
---

# Antigravity 升级提示「无法关闭」怎么解决

在 Windows 上自动更新 Antigravity 时，弹窗写着「Antigravity 无法关闭」，问题并不总出在主窗口没关掉。除了后台残留的 `language_server.exe` 等子进程会占住安装目录，更隐蔽的情况是进程明明已经清零、安装包依然报同一句错——这是因为 NSIS 安装程序把旧版卸载失败也统一归进了这条提示。下面按从简到繁的顺序，先排残留进程，再给出绕开旧版卸载器、直接用官方缓存安装包干净升级的做法。

## 一、报错现象

触发自动更新并重启后，安装进度条走了一段便停住，弹出黄色感叹号警告框：

> Antigravity 无法关闭。  
> 请手动关闭它，然后单击重试以继续。

![Windows 升级 Antigravity 时弹出 Antigravity 无法关闭请手动关闭后重试警告窗口](/images/antigravity-update-cannot-close/error-cannot-close.png)

如果只是普通残留，关掉软件或结束进程后点 **「重试」** 就能过去。但实测中经常遇到更让人摸不着头脑的二阶段卡死：手动退出软件后，在外部终端执行 `taskkill` 强制结束进程，系统明确返回**没有找到 `Antigravity.exe` 和 `language_server.exe`**，回到安装弹窗点 **「重试」** 却依旧卡在原地。

![在外部 PowerShell 执行 taskkill 检查 Antigravity 与 language_server 均提示没有找到进程](/images/antigravity-update-cannot-close/taskkill-no-process-found.png)

## 二、常见原因：为什么进程没了还报“无法关闭”

把 Antigravity 的安装目录和自动更新安装包拆开核对后，常见诱因主要有三类：

| 表现特征 | 实际原因 | 对应处理思路 |
| :--- | :--- | :--- |
| 关了主窗口，任务管理器里仍有残留 | 安装目录下除了主程序 `Antigravity.exe`，还有 `resources\bin\language_server.exe`、`agy-desktop-helper.exe` 等子进程；只要其中一个没退出，安装目录就会被锁 | 在任务管理器或外部命令行里把主程序和子进程一并结束 |
| `taskkill` 已确认零残留，点 **「重试」** 仍弹同一句错 | 安装包采用 Electron-builder NSIS 打包，升级时会先复制并静默运行旧版卸载器 `Uninstall Antigravity.exe` 清理旧目录；只要旧版卸载器返回非零退出码（例如安全软件拦截临时目录中的卸载程序、系统 `%TEMP%` 迁移到非系统盘，或个别文件句柄短暂未释放），NSIS 会统一弹出「无法关闭」，而不显示底层真实报错 | 跳过卡住的旧版卸载流程，改用官方已下载好的升级包手动覆盖替换 |
| 刚退出软件立刻点更新 | 系统文件句柄或安全软件实时扫描尚未释放，旧目录在几秒内无法删除或改名 | 稍等几秒再点重试，或彻底退出后再操作 |

一句话划清边界：看到「无法关闭」，别只盯着 `Antigravity.exe` 一个进程；如果相关进程已经清零还是过不去，多半是安装包自己卡在“卸载旧版”这一步。

## 三、排查与解决步骤

按耗时从短到长逐级处理，每一步都能独立验证。

### 第 1 步：彻底结束主程序与后台子进程（先试这步）

1. 先正常退出 Antigravity；若任务栏右下角系统托盘仍有图标，右键彻底退出。
2. 按 `Win + R` 输入 `cmd` 回车，在系统自带终端里执行（不要在 Antigravity 内置终端运行）：

```cmd
taskkill /F /IM Antigravity.exe /IM language_server.exe /IM agy-desktop-helper.exe
```

3. 也可以按 `Ctrl + Shift + Esc` 打开 **「任务管理器 → 详细信息」**，确认列表里已经没有 `Antigravity.exe`、`language_server.exe` 和 `agy-desktop-helper.exe`。
4. 回到报错弹窗点 **「重试」**。如果进度条顺利走完，问题到这里就解决了。

### 第 2 步：进程已清零仍报错，先找到官方缓存升级包

如果第 1 步里命令行已经提示“没有找到进程”，点 **「重试」** 还是弹回原框，就不必继续硬点，直接点 **「取消」** 关掉卡住的安装窗口。

Antigravity 自动更新前已经把最新版安装包下载到了本机缓存目录：

- 官方安装包：`%LOCALAPPDATA%\antigravity-updater\pending\Antigravity-x64.exe`
- 校验清单：`%LOCALAPPDATA%\antigravity-updater\pending\update-info.json`（内含官方 SHA-512 校验值）

::: warning 个人配置与历史对话会不会丢？
Antigravity 的程序本体装在 `%LOCALAPPDATA%\Programs\antigravity`，而登录状态、软件配置与历史对话存放在 `%APPDATA%\Antigravity` 以及用户目录下的 `.gemini` 中。下面只替换程序本体目录，不会动到个人数据；不过操作前仍建议确认当前没有未保存的工作文件。
:::

### 第 3 步：绕开卡死的旧版卸载器，安全替换程序目录

根据当前环境的限制程度，给出两种做法：先试省事的做法 A；如果做法 A 依然被安全软件或卸载逻辑拦住，再用做法 B。

#### 做法 A：先改名旧目录，再直接运行官方安装包（推荐先试）

1. 按第 1 步确认所有相关进程均已退出。
2. 在资源管理器地址栏输入 `%LOCALAPPDATA%\Programs` 回车，把 `antigravity` 文件夹临时重命名为 `antigravity.bak`。
   - 如果连重命名都提示“文件夹正在使用”，直接重启一次电脑，**重启后不要打开 Antigravity**，再执行重命名。
3. 打开 `%LOCALAPPDATA%\antigravity-updater\pending`，双击运行 `Antigravity-x64.exe` 完成安装。
4. 新版本正常打开后，回到 `%LOCALAPPDATA%\Programs` 删除 `antigravity.bak` 即可。

#### 做法 B：安装包仍卡死时，用 7-Zip 提取官方载荷做同盘原子替换

如果双击 `Antigravity-x64.exe` 仍会触发旧版卸载器报错，可以直接从这份已通过签名的官方 NSIS 安装包里取出压缩载荷 `$PLUGINSDIR\app-64.7z` 和新版卸载器 `$R0\Uninstall Antigravity.exe`，在同盘解压校验后直接改名替换。整个过程不走旧版卸载器，且替换前保留旧目录，失败可瞬间回滚。

下面是一段不写死盘符与用户名的 PowerShell 脚本，按需在**外部 PowerShell 窗口**中运行（前提：本机已安装 7-Zip 且已彻底退出 Antigravity）：

```powershell
$ErrorActionPreference = 'Stop'

$programsDir = Join-Path $env:LOCALAPPDATA 'Programs'
$instDir     = Join-Path $programsDir 'antigravity'
$stageDir    = Join-Path $programsDir 'antigravity.staging'
$backupDir   = Join-Path $programsDir 'antigravity.bak'
$updaterDir  = Join-Path $env:LOCALAPPDATA 'antigravity-updater'
$pendingDir  = Join-Path $updaterDir 'pending'
$pendingExe  = Join-Path $pendingDir 'Antigravity-x64.exe'
$infoFile    = Join-Path $pendingDir 'update-info.json'
$tmpExtract  = Join-Path $env:TEMP 'ag-upgrade-extract'

# 1. 校验官方安装包签名与 SHA-512
$sig = Get-AuthenticodeSignature $pendingExe
if ($sig.Status -ne 'Valid') { throw "安装包数字签名校验未通过：$($sig.Status)" }

$info = Get-Content $infoFile -Raw | ConvertFrom-Json
$sha = [System.Security.Cryptography.SHA512]::Create()
$fs = [System.IO.File]::OpenRead($pendingExe)
$actualHash = [Convert]::ToBase64String($sha.ComputeHash($fs))
$fs.Close()
if ($actualHash -ne $info.sha512) { throw "安装包 SHA-512 校验不一致，已中止。" }

# 2. 提取官方载荷到同盘暂存目录
$7z = (Get-Command 7z -ErrorAction SilentlyContinue).Source
if (-not $7z) { $7z = Join-Path $env:ProgramFiles '7-Zip\7z.exe' }
if (-not (Test-Path $7z)) { throw "未找到 7-Zip，请先安装或改为使用做法 A。" }

Remove-Item $stageDir, $tmpExtract -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path $stageDir, $tmpExtract | Out-Null

& $7z e -tnsis $pendingExe '$PLUGINSDIR\app-64.7z' '$R0\Uninstall Antigravity.exe' "-o$tmpExtract" -y | Out-Null
& $7z x (Join-Path $tmpExtract 'app-64.7z') "-o$stageDir" -y | Out-Null
Copy-Item (Join-Path $tmpExtract 'Uninstall Antigravity.exe') (Join-Path $stageDir 'Uninstall Antigravity.exe') -Force
Remove-Item $tmpExtract -Recurse -Force -ErrorAction SilentlyContinue

$newVer = (Get-Item (Join-Path $stageDir 'Antigravity.exe')).VersionInfo.FileVersion
Write-Host "暂存目录校验通过，待替换版本：$newVer"

# 3. 结束残留进程并同盘原子替换（失败自动回滚）
Get-CimInstance Win32_Process | Where-Object {
    ($_.ExecutablePath -and $_.ExecutablePath.StartsWith($instDir, [System.StringComparison]::OrdinalIgnoreCase)) -or
    ($_.Name -in @('Antigravity.exe', 'language_server.exe', 'agy-desktop-helper.exe'))
} | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }

Start-Sleep -Seconds 1
Remove-Item $backupDir -Recurse -Force -ErrorAction SilentlyContinue
Move-Item -LiteralPath $instDir -Destination $backupDir
try {
    Move-Item -LiteralPath $stageDir -Destination $instDir
} catch {
    Move-Item -LiteralPath $backupDir -Destination $instDir -ErrorAction SilentlyContinue
    throw "替换失败，已自动回滚旧版本：$($_.Exception.Message)"
}

# 4. 同步卸载注册表版本号与更新缓存，防止启动后重复提示更新
Get-ChildItem 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall' | ForEach-Object {
    $item = Get-ItemProperty $_.PSPath -ErrorAction SilentlyContinue
    if ($item.DisplayName -like 'Antigravity*') {
        Set-ItemProperty -Path $_.PSPath -Name 'DisplayName' -Value "Antigravity $newVer"
        Set-ItemProperty -Path $_.PSPath -Name 'DisplayVersion' -Value $newVer
    }
}
Copy-Item -LiteralPath $pendingExe -Destination (Join-Path $updaterDir 'installer.exe') -Force
Remove-Item -LiteralPath $pendingDir -Recurse -Force -ErrorAction SilentlyContinue

# 5. 清理备份并启动新版本
Remove-Item -LiteralPath $backupDir -Recurse -Force -ErrorAction SilentlyContinue
Start-Process -FilePath (Join-Path $instDir 'Antigravity.exe')
Write-Host "升级完成，已启动 Antigravity $newVer。"
```

::: tip 如果想让 Antigravity 里的 AI Agent 帮你执行升级
不要直接在内置终端或普通子进程里启动上述替换脚本。Windows 会把子进程归入同一进程组（Job Object），一旦命令会话结束或脚本杀掉 `Antigravity.exe`，替换脚本自己也会被连带终止、停在半路。确实需要自升级时，应通过 Windows 任务计划程序（由系统 `svchost` 独立托管，脚本启动后顺手删掉该一次性任务）脱离原进程组再执行。
:::

## 四、如何验证已升级成功

升级完成后，逐项核对下面三条即可确认落地干净：

- ☐ 重新打开 Antigravity 能正常进入界面，原有的本地配置、登录态与历史对话都在；
- ☐ 在 `%LOCALAPPDATA%\Programs\antigravity` 中右键 `Antigravity.exe`，打开 **「属性 → 详细信息」**，确认「文件版本」已更新为目标新版本；
- ☐ 打开 `%APPDATA%\Antigravity\logs\main.log` 拉到末尾，能看到 `Starting app (v...)` 对应新版本号，且自动更新日志显示 `Up to date`，不再反复弹窗催更新。

## 五、日常预防建议

- 点击「重启并更新」前，先让正在运行的长任务或后台脚本收尾，降低子进程占住安装目录的概率。
- 如果本机开启了较严格的安全软件行为拦截，或者把 `%TEMP%` 迁移到了非系统盘，后续再遇到自动更新反复提示「无法关闭」时，直接用第 3 步的做法 A（先改名旧目录再跑官方安装包）通常比反复点 **「重试」** 省时间。
- 改名备份出来的 `antigravity.bak` 等新版本正常打开确认无误后再删，始终给自己留一条秒级回滚的退路。

相关阅读：更多软件报错定位可回看 [常见报错与避坑排查总览](/faq/)；如果你同时在整理本地目录与网盘隔离，也可以参考 [用百度网盘挂载 Zotero 附件，实现异地科研](/guide/zotero-baidu-netdisk-attachments)。
