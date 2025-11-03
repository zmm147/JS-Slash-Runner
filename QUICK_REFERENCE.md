# Tavern Helper 快速参考

快速查找常用 API 和功能。

## 🎯 核心概念

```javascript
// 全局对象
TavernHelper  // 主 API
YAML          // YAML 解析
z             // Zod 验证
$             // jQuery
```

## 📦 变量操作

```javascript
// 读取变量
const value = getVariable('key');

// 设置/更新变量
insertOrAssignVariable('key', 'value');

// 批量操作
insertOrAssignVariables({ key1: 'val1', key2: 'val2' });

// 删除变量
deleteVariable('key');

// 获取所有变量
const allVars = getVariables();
```

## 🔘 按钮管理

```javascript
// 设置按钮
replaceScriptButtons([
  { name: '按钮1', visible: true },
  { name: '按钮2', visible: false }
]);

// 添加按钮（不重复）
appendInexistentScriptButtons([
  { name: '新按钮', visible: true }
]);

// 监听点击
eventOnButton('按钮1', () => {
  console.log('点击了按钮1');
});
```

## 💬 消息操作

```javascript
// 获取所有消息
const messages = TavernHelper.getChatMessages();

// 创建新消息
TavernHelper.createChatMessages([{
  name: '角色名',
  is_user: false,
  mes: '消息内容'
}]);

// 修改消息
TavernHelper.setChatMessage(messageId, {
  mes: '新内容'
});

// 删除消息
TavernHelper.deleteChatMessages([messageId]);

// 获取最后一条消息 ID
const lastId = TavernHelper.getLastMessageId();
```

## 🤖 生成 AI 回复

```javascript
// 简单生成
TavernHelper.generate({
  prompt: '你的提示词'
});

// 原始生成（更多控制）
TavernHelper.generateRaw({
  prompt: '提示词',
  // 更多选项...
});

// 停止生成
TavernHelper.stopAllGeneration();
TavernHelper.stopGenerationById(generationId);
```

## 🎧 事件监听

```javascript
// 监听事件
eventOn(TavernHelper.tavern_events.MESSAGE_RECEIVED, (data) => {
  console.log('收到消息', data);
});

// 只监听一次
eventOnce(TavernHelper.tavern_events.CHAT_CHANGED, () => {
  console.log('聊天已切换');
});

// 监听按钮
eventOnButton('按钮名', () => {
  // 处理点击
});

// 移除监听
eventRemoveListener(eventType, handler);
```

### 常用事件

```javascript
TavernHelper.tavern_events.MESSAGE_SENT       // 消息发送
TavernHelper.tavern_events.MESSAGE_RECEIVED   // 消息接收
TavernHelper.tavern_events.CHAT_CHANGED       // 切换聊天
TavernHelper.tavern_events.CHARACTER_CHANGED  // 切换角色
TavernHelper.tavern_events.GENERATION_STARTED // 开始生成
TavernHelper.tavern_events.GENERATION_ENDED   // 生成结束
```

## 👤 角色信息

```javascript
// 获取角色数据
const charData = TavernHelper.getCharData();
console.log(charData.name);        // 名称
console.log(charData.description); // 描述
console.log(charData.first_mes);   // 第一条消息

// 获取头像路径
const avatar = TavernHelper.getCharAvatarPath();

// 获取聊天历史摘要
const brief = TavernHelper.getChatHistoryBrief();

// 获取聊天历史详情
const detail = TavernHelper.getChatHistoryDetail();
```

## 📚 世界书 (Worldbook)

```javascript
// 获取世界书
const wb = TavernHelper.getWorldbook('name');

// 创建世界书
TavernHelper.createWorldbook('name', { entries: [] });

// 删除世界书
TavernHelper.deleteWorldbook('name');

// 获取所有世界书名称
const names = TavernHelper.getWorldbookNames();

// 获取角色的世界书
const charWbs = TavernHelper.getCharWorldbookNames();

// 绑定世界书到角色
TavernHelper.rebindCharWorldbooks(['wb1', 'wb2']);
```

## ⚙️ 预设 (Preset)

```javascript
// 获取当前预设名
const presetName = TavernHelper.getLoadedPresetName();

// 加载预设
TavernHelper.loadPreset('preset_name');

// 获取预设内容
const preset = TavernHelper.getPreset('preset_name');

// 创建预设
TavernHelper.createPreset('preset_name', presetData);

// 删除预设
TavernHelper.deletePreset('preset_name');

// 获取所有预设名
const presets = TavernHelper.getPresetNames();
```

## 🎵 音频播放

```javascript
// 播放音频
TavernHelper.playAudio('file.mp3', {
  loop: true,
  volume: 0.5
});

// 暂停音频
TavernHelper.pauseAudio();

// 获取音频列表
const audioList = TavernHelper.getAudioList();

// 替换音频列表
TavernHelper.replaceAudioList(['audio1.mp3', 'audio2.mp3']);
```

## 🔨 工具函数

```javascript
// 执行 slash 命令
TavernHelper.triggerSlash('/help');

// 替换宏
const text = TavernHelper.substitudeMacros('{{char}} says {{user}}');

// 格式化为显示消息
const formatted = TavernHelper.formatAsDisplayedMessage(message);

// 错误捕获
TavernHelper.errorCatched(() => {
  // 你的代码
});
```

## 🎮 自定义宏

```javascript
// 注册宏
TavernHelper.registerMacroLike('my_macro', () => {
  return '宏的值';
});

// 使用: {{my_macro}}

// 注销宏
TavernHelper.unregisterMacroLike('my_macro');
```

## 📖 脚本信息

```javascript
// 获取脚本信息
const info = getScriptInfo();

// 设置脚本信息
replaceScriptInfo('作者：张三\n版本：1.0');
```

## 🔍 调试技巧

```javascript
// 查看 TavernHelper API
console.log(Object.keys(TavernHelper));

// 查看所有事件
console.log(TavernHelper.tavern_events);
console.log(TavernHelper.iframe_events);

// 查看所有变量
console.log(TavernHelper.getVariables());

// 错误处理
try {
  // 你的代码
} catch (error) {
  console.error('错误:', error);
}
```

## 💾 数据持久化

```javascript
// 使用变量系统保存复杂数据
const gameData = {
  player: { hp: 100, mp: 50 },
  inventory: ['sword', 'potion']
};

// 保存
insertOrAssignVariable('game_data', JSON.stringify(gameData));

// 读取
const savedData = JSON.parse(getVariable('game_data') || '{}');
```

## 🎯 常见模式

### 初始化模式

```javascript
function init() {
  // 检查是否首次运行
  const isFirstRun = !getVariable('initialized');
  
  if (isFirstRun) {
    // 首次运行的初始化
    insertOrAssignVariable('initialized', 'true');
    // ... 更多初始化
  }
  
  // 设置按钮和事件监听
  setupButtons();
  setupEventListeners();
}

init();
```

### 状态机模式

```javascript
function setState(newState) {
  insertOrAssignVariable('current_state', newState);
  updateButtons(newState);
}

function getState() {
  return getVariable('current_state') || 'idle';
}

// 根据状态更新按钮
function updateButtons(state) {
  const buttons = {
    idle: [{ name: '开始', visible: true }],
    running: [{ name: '暂停', visible: true }],
    paused: [{ name: '继续', visible: true }]
  };
  
  replaceScriptButtons(buttons[state] || buttons.idle);
}
```

### 命令模式

```javascript
const commands = {
  '/help': () => console.log('帮助信息'),
  '/status': () => showStatus(),
  '/reset': () => resetGame()
};

eventOn(TavernHelper.tavern_events.MESSAGE_SENT, (data) => {
  const msg = data.mes || '';
  
  for (const [cmd, handler] of Object.entries(commands)) {
    if (msg.startsWith(cmd)) {
      handler();
      break;
    }
  }
});
```

## 📚 更多资源

- [完整使用指南](./USAGE_GUIDE.md)
- [示例脚本集](./EXAMPLES.md)
- [在线文档](https://n0vi028.github.io/JS-Slash-Runner-Doc/)
- [类型定义](./@types/)

---

**💡 提示**: 按 F12 打开控制台，输入 `window.TavernHelper` 查看所有可用 API！
