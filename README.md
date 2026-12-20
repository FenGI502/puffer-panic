# 河豚碰碰 · Puffer Panic!

**两只河豚，一个越缩越小的绳圈。谁会先松手？**

<p align="center">
  <a href="https://fengi502.github.io/puffer-panic/"><b>▶ 立即试玩</b></a>
  &nbsp;·&nbsp;
  <a href="https://11i.xyz/fengi502/puffer-panic"><b>🌐 iuiu 联机版（含好友联机）</b></a>
</p>

![河豚碰碰 Puffer Panic! 游戏画面](media/zh-landscape.png)

## 玩法

按住 **A** 把自己鼓起来：能顶住冲撞，也能蓄力。松开就朝对手冲过去——蓄满也会自动出击。冲撞之后，在恢复阶段提前按住 A，恢复结束时就会直接接上下一次蓄力。

开局六秒后，绳圈开始收紧。把对手的身体中心撞出圈就得一分，**先拿三分**的一方戴上小皇冠。

| 模式 | 操作 |
| --- | --- |
| 人机练习 | 按住 **A** 蓄力，松开冲撞 |
| 同屏双人 | 金豚按 **A**，红豚按 **L** |
| 触屏 | 每位玩家按住自己那一半的按钮 |

游戏支持 **简体中文 / English** 随时切换，可以开关音效，横屏、竖屏都能玩。

## 关于这个版本

- 版本：**v0.2**
- 技术：原生 HTML、CSS、JavaScript 与 Canvas，无需构建、无需后端，打开网页即可玩。
- 本 GitHub Pages 版本包含 **人机练习** 与 **同屏双人** 两种模式，完全在浏览器本地运行。
- **好友联机** 需要在 [iuiu](https://11i.xyz) 平台托管并由平台注入 SDK 配置，因此在 GitHub Pages 上不会显示联机入口。想和好友联机，请打开 **[iuiu 平台的在线版本](https://11i.xyz/fengi502/puffer-panic)**，选择「好友联机」创建私人房间并分享邀请链接或房间号。

## 本地运行

下载本仓库后直接双击 `index.html` 即可开始游戏；也可以用任意静态文件服务器托管，例如：

```bash
npx serve .
```

## 目录结构

```
.
├── index.html          # 游戏页面
├── game.js             # 游戏逻辑
├── iuiu.js             # iuiu SDK 运行库（仅联机模式使用）
├── THIRD_PARTY.txt     # 第三方组件许可
├── media/              # 封面、图标与截图
└── .nojekyll
```

## 第三方组件

- [@iuiu-game/sdk](https://www.npmjs.com/package/@iuiu-game/sdk/v/0.1.4) v0.1.4（MIT License），许可全文见 [THIRD_PARTY.txt](THIRD_PARTY.txt)。

---

## English

**Two pufferfish. One shrinking ring. Who lets go first?**

Your friend is puffing up. Do you hit first, or brace for the bump and catch them on the rebound?

Hold **A** to puff up and resist a hit. Release to dash — your puffer aims for you, and a full puff launches on its own. Hold through recovery to queue your next puff. After six seconds the rope starts closing in. Push your rival's center past the rope to score — first to three wins!

**Play:** <https://fengi502.github.io/puffer-panic/> · **Online multiplayer (iuiu):** <https://11i.xyz/fengi502/puffer-panic>

This GitHub Pages build features **Solo (vs AI)** and **Local 2P** (Gold: `A`, Coral: `L`; on touchscreens, each player holds their own side). Online private rooms require hosting on the iuiu platform with its SDK configuration, so the Online option is not shown in this build — play the iuiu version linked above to invite a friend to a private room.

Built with plain HTML, CSS, JavaScript and Canvas. No build step, no backend — just open the page and play. Requires a modern desktop or mobile browser.

Switch between **English** and **简体中文** at any time.
