# Tavern Helper 使用指南

## 🎯 概述

Tavern Helper 是一个 SillyTavern 扩展，允许你在 SillyTavern 中运行自定义 JavaScript 代码。通过 iframe 隔离执行脚本，提供安全的脚本运行环境。

## 📚 完整文档

详细文档请访问：https://n0vi028.github.io/JS-Slash-Runner-Doc/

## 🚀 快速开始

### 1. 安装插件

1. 在 SillyTavern 中打开 **扩展** > **扩展设置**
2. 找到 **Tavern Helper** 扩展并启用

### 2. 在脚本中编写代码

#### 基础示例

```javascript
// 简单的 Hello World
console.log('Hello from Tavern Helper!');

// 获取当前角色数据
const charData = TavernHelper.getCharData();
console.log('当前角色:', charData.name);
```

#### 创建脚本按钮

```javascript
// 设置脚本按钮
replaceScriptButtons([
  { name: '开始游戏', visible: true },
  { name: '查看状态', visible: true }
]);

// 监听按钮点击事件
eventOnButton('开始游戏', () => {
  console.log('游戏开始！');
  // 发送消息
  TavernHelper.generate({ prompt: '游戏开始了，你要做什么？' });
});

eventOnButton('查看状态', () => {
  const hp = getVariable('player_hp') || 100;
  const mp = getVariable('player_mp') || 50;
  console.log(`状态 - HP: ${hp}, MP: ${mp}`);
});
```

## 🔧 核心 API

### 全局对象

在脚本中可以使用以下全局对象：

- `TavernHelper` - 主 API 对象
- `YAML` - YAML 解析库
- `z` - Zod 验证库（已自动导入）
- `$` - jQuery（SillyTavern 提供）

### 常用功能

#### 1. 变量管理

```javascript
// 获取变量
const value = getVariable('my_var');

// 设置变量
insertOrAssignVariable('player_name', '冒险者');
insertOrAssignVariable('player_level', 1);

// 获取所有变量
const allVars = getVariables();

// 删除变量
deleteVariable('temp_var');
```

#### 2. 消息生成

```javascript
// 简单生成
TavernHelper.generate({
  prompt: '你好，今天天气怎么样？'
});

// 停止生成
TavernHelper.stopAllGeneration();

// 原始生成（更多控制）
TavernHelper.generateRaw({
  prompt: '自定义提示词',
  // ... 更多选项
});
```

#### 3. 聊天消息操作

```javascript
// 获取聊天消息
const messages = TavernHelper.getChatMessages();
console.log('消息数量:', messages.length);

// 添加消息
TavernHelper.createChatMessages([
  {
    name: '系统',
    is_user: false,
    mes: '这是一条系统消息'
  }
]);

// 获取最后一条消息
const lastId = TavernHelper.getLastMessageId();
```

#### 4. 事件监听

```javascript
// 监听酒馆事件
eventOn(TavernHelper.tavern_events.MESSAGE_SENT, (data) => {
  console.log('消息已发送:', data);
});

// 监听生成完成
eventOn(TavernHelper.tavern_events.GENERATION_ENDED, () => {
  console.log('AI 回复完成');
});

// 监听按钮点击
eventOnButton('我的按钮', () => {
  console.log('按钮被点击');
});

// 只监听一次
eventOnce(TavernHelper.tavern_events.CHAT_CHANGED, () => {
  console.log('聊天已切换');
});
```

#### 5. 世界书 (Worldbook) 操作

```javascript
// 获取世界书
const worldbook = TavernHelper.getWorldbook('my_worldbook');

// 创建世界书
TavernHelper.createWorldbook('new_worldbook', {
  entries: []
});

// 获取角色的世界书
const charWorldbooks = TavernHelper.getCharWorldbookNames();
console.log('角色世界书:', charWorldbooks);
```

#### 6. 预设 (Preset) 操作

```javascript
// 获取当前预设
const presetName = TavernHelper.getLoadedPresetName();
console.log('当前预设:', presetName);

// 加载预设
TavernHelper.loadPreset('my_preset');

// 获取所有预设名称
const presets = TavernHelper.getPresetNames();
```

#### 7. 音频播放

```javascript
// 播放音频
TavernHelper.playAudio('background_music.mp3', {
  loop: true,
  volume: 0.5
});

// 暂停音频
TavernHelper.pauseAudio();

// 获取音频列表
const audioList = TavernHelper.getAudioList();
```

## 🎮 实战示例

### 示例 1：简单的 RPG 状态系统

```javascript
// 初始化玩家状态
function initPlayer() {
  insertOrAssignVariable('player_hp', 100);
  insertOrAssignVariable('player_mp', 50);
  insertOrAssignVariable('player_level', 1);
  insertOrAssignVariable('player_exp', 0);
}

// 设置按钮
replaceScriptButtons([
  { name: '查看状态', visible: true },
  { name: '休息', visible: true },
  { name: '探险', visible: true }
]);

// 查看状态
eventOnButton('查看状态', () => {
  const hp = getVariable('player_hp');
  const mp = getVariable('player_mp');
  const level = getVariable('player_level');
  const exp = getVariable('player_exp');
  
  TavernHelper.createChatMessages([{
    name: '系统',
    is_user: false,
    mes: `📊 状态\nHP: ${hp}/100\nMP: ${mp}/50\n等级: ${level}\n经验: ${exp}`
  }]);
});

// 休息恢复
eventOnButton('休息', () => {
  insertOrAssignVariable('player_hp', 100);
  insertOrAssignVariable('player_mp', 50);
  
  TavernHelper.createChatMessages([{
    name: '系统',
    is_user: false,
    mes: '💤 你休息了一会儿，HP 和 MP 已恢复！'
  }]);
});

// 探险
eventOnButton('探险', () => {
  const hp = getVariable('player_hp');
  if (hp < 20) {
    TavernHelper.createChatMessages([{
      name: '系统',
      is_user: false,
      mes: '⚠️ HP 太低了，先休息一下吧！'
    }]);
    return;
  }
  
  // 随机遇敌
  const damage = Math.floor(Math.random() * 30) + 10;
  const newHp = Math.max(0, hp - damage);
  insertOrAssignVariable('player_hp', newHp);
  
  const exp = getVariable('player_exp') + 20;
  insertOrAssignVariable('player_exp', exp);
  
  TavernHelper.generate({
    prompt: `你在探险中遇到了敌人！受到了 ${damage} 点伤害，获得了 20 点经验。`
  });
});

// 初始化
initPlayer();
```

### 示例 2：自动回复监控

```javascript
// 监控 AI 回复中的关键词
eventOn(TavernHelper.tavern_events.MESSAGE_RECEIVED, (data) => {
  const message = data.mes || data.message || '';
  
  // 检测关键词
  if (message.includes('战斗')) {
    console.log('检测到战斗场景！');
    TavernHelper.playAudio('battle_music.mp3');
  }
  
  if (message.includes('商店')) {
    console.log('检测到商店场景！');
    replaceScriptButtons([
      { name: '购买物品', visible: true },
      { name: '出售物品', visible: true },
      { name: '离开', visible: true }
    ]);
  }
});
```

### 示例 3：自定义宏

```javascript
// 注册自定义宏
TavernHelper.registerMacroLike('player_status', () => {
  const hp = getVariable('player_hp') || 100;
  const mp = getVariable('player_mp') || 50;
  return `HP:${hp} MP:${mp}`;
});

// 在提示词中使用: {{player_status}}
```

### 示例 4：定时任务

```javascript
// 每隔 5 秒检查一次
setInterval(() => {
  const hp = getVariable('player_hp');
  if (hp < 20) {
    console.warn('⚠️ 警告：生命值过低！');
  }
}, 5000);
```

## 🔐 安全提示

> ⚠️ **重要警告**
> 
> - 只运行来源可信的脚本
> - 仔细检查脚本内容，避免运行恶意代码
> - 脚本可以访问你的聊天记录、API 密钥等敏感信息
> - 不建议在生产环境中运行未经测试的脚本

## 🐛 调试技巧

### 1. 使用控制台

按 F12 打开浏览器控制台，可以：

```javascript
// 查看 TavernHelper API
console.log(window.TavernHelper);

// 查看所有变量
console.log(TavernHelper.getVariables());

// 查看事件列表
console.log(TavernHelper.tavern_events);
console.log(TavernHelper.iframe_events);
```

### 2. 错误处理

```javascript
// 包装在 try-catch 中
try {
  // 你的代码
  const data = TavernHelper.getCharData();
} catch (error) {
  console.error('出错了:', error);
}

// 使用 errorCatched 辅助函数
TavernHelper.errorCatched(() => {
  // 你的代码
});
```

### 3. 日志输出

```javascript
// 详细日志
console.log('[我的脚本] 开始执行');
console.log('[我的脚本] 当前变量:', getVariables());
console.log('[我的脚本] 执行完成');
```

## 📖 更多资源

- **完整 API 文档**: https://n0vi028.github.io/JS-Slash-Runner-Doc/
- **类型定义**: 查看 `@types/` 文件夹中的 `.d.ts` 文件
- **浏览器控制台**: 输入 `window.TavernHelper` 查看所有可用方法

## ❓ 常见问题

### Q: 如何查看所有可用的 API？

A: 在浏览器控制台中输入：
```javascript
console.log(Object.keys(window.TavernHelper));
```

### Q: 脚本在哪里运行？

A: 脚本在隔离的 iframe 中运行，与 SillyTavern 主页面分离，提供安全性。

### Q: 如何持久化数据？

A: 使用变量系统：
```javascript
// 变量会自动保存
insertOrAssignVariable('my_data', JSON.stringify({key: 'value'}));

// 读取时解析
const data = JSON.parse(getVariable('my_data') || '{}');
```

### Q: 脚本按钮在哪里显示？

A: 脚本按钮会显示在 Tavern Helper 扩展面板中，你需要先打开扩展面板才能看到按钮。

---

**祝你使用愉快！如有问题，请参考完整文档或提交 Issue。** 🎉
