# Tavern Helper 示例脚本集

这里收集了一些实用的示例脚本，帮助你快速上手 Tavern Helper。

## 📁 目录

- [基础示例](#基础示例)
- [游戏系统](#游戏系统)
- [自动化工具](#自动化工具)
- [UI 增强](#ui-增强)
- [数据管理](#数据管理)

---

## 基础示例

### 1. Hello World

```javascript
// 最简单的示例
console.log('Hello from Tavern Helper!');

// 显示消息
TavernHelper.createChatMessages([{
  name: '助手',
  is_user: false,
  mes: '你好！我是 Tavern Helper 脚本。'
}]);
```

### 2. 获取角色信息

```javascript
// 获取当前角色数据
const charData = TavernHelper.getCharData();

console.log('角色名称:', charData.name);
console.log('角色描述:', charData.description);
console.log('第一条消息:', charData.first_mes);

// 获取角色头像路径
const avatarPath = TavernHelper.getCharAvatarPath();
console.log('头像路径:', avatarPath);
```

### 3. 简单按钮

```javascript
// 创建一个简单的按钮
replaceScriptButtons([
  { name: '点我', visible: true }
]);

// 监听按钮点击
eventOnButton('点我', () => {
  console.log('按钮被点击了！');
  TavernHelper.createChatMessages([{
    name: '系统',
    is_user: false,
    mes: '你点击了按钮！'
  }]);
});
```

---

## 游戏系统

### 1. 完整 RPG 系统

```javascript
// ========================================
// RPG 游戏系统
// ========================================

// 初始化游戏数据
function initGame() {
  const savedData = getVariable('rpg_data');
  
  if (!savedData) {
    // 首次运行，初始化数据
    const gameData = {
      player: {
        name: '冒险者',
        level: 1,
        exp: 0,
        hp: 100,
        maxHp: 100,
        mp: 50,
        maxMp: 50,
        gold: 100
      },
      inventory: [],
      quests: []
    };
    
    insertOrAssignVariable('rpg_data', JSON.stringify(gameData));
    return gameData;
  }
  
  return JSON.parse(savedData);
}

// 保存游戏数据
function saveGame(gameData) {
  insertOrAssignVariable('rpg_data', JSON.stringify(gameData));
}

// 获取游戏数据
function getGameData() {
  return JSON.parse(getVariable('rpg_data') || '{}');
}

// 显示状态
function showStatus() {
  const data = getGameData();
  const p = data.player;
  
  const statusText = `
📊 **角色状态**
━━━━━━━━━━━━━━
👤 ${p.name} - Lv.${p.level}
❤️ HP: ${p.hp}/${p.maxHp}
💙 MP: ${p.mp}/${p.maxMp}
⭐ EXP: ${p.exp}/${p.level * 100}
💰 Gold: ${p.gold}
━━━━━━━━━━━━━━
  `.trim();
  
  TavernHelper.createChatMessages([{
    name: '系统',
    is_user: false,
    mes: statusText
  }]);
}

// 休息恢复
function rest() {
  const data = getGameData();
  data.player.hp = data.player.maxHp;
  data.player.mp = data.player.maxMp;
  saveGame(data);
  
  TavernHelper.createChatMessages([{
    name: '系统',
    is_user: false,
    mes: '💤 你休息了一会儿，HP 和 MP 完全恢复了！'
  }]);
}

// 探险
function explore() {
  const data = getGameData();
  const p = data.player;
  
  if (p.hp < 20) {
    TavernHelper.createChatMessages([{
      name: '系统',
      is_user: false,
      mes: '⚠️ HP 太低了，先休息一下吧！'
    }]);
    return;
  }
  
  // 随机遇敌
  const enemyLevel = p.level + Math.floor(Math.random() * 3) - 1;
  const damage = Math.floor(Math.random() * 30) + 10;
  const expGain = enemyLevel * 20;
  const goldGain = enemyLevel * 10;
  
  p.hp = Math.max(0, p.hp - damage);
  p.exp += expGain;
  p.gold += goldGain;
  
  // 检查升级
  const expNeeded = p.level * 100;
  if (p.exp >= expNeeded) {
    p.level++;
    p.maxHp += 20;
    p.maxMp += 10;
    p.hp = p.maxHp;
    p.mp = p.maxMp;
    p.exp -= expNeeded;
    
    TavernHelper.createChatMessages([{
      name: '系统',
      is_user: false,
      mes: `🎉 恭喜！升级到 Lv.${p.level}！\nHP +20, MP +10`
    }]);
  }
  
  saveGame(data);
  
  const battleText = `
⚔️ **战斗结果**
━━━━━━━━━━━━━━
遇到了 Lv.${enemyLevel} 的怪物！
受到伤害: -${damage} HP
获得经验: +${expGain} EXP
获得金币: +${goldGain} Gold
━━━━━━━━━━━━━━
当前 HP: ${p.hp}/${p.maxHp}
  `.trim();
  
  TavernHelper.createChatMessages([{
    name: '系统',
    is_user: false,
    mes: battleText
  }]);
}

// 商店
function openShop() {
  const shopButtons = [
    { name: '🧪 购买药水 (50G)', visible: true },
    { name: '⚔️ 购买武器 (200G)', visible: true },
    { name: '🛡️ 购买防具 (150G)', visible: true },
    { name: '🚪 离开商店', visible: true }
  ];
  
  replaceScriptButtons(shopButtons);
  
  TavernHelper.createChatMessages([{
    name: '商人',
    is_user: false,
    mes: '欢迎光临！看看我的商品吧。'
  }]);
}

function buyItem(itemName, cost) {
  const data = getGameData();
  
  if (data.player.gold < cost) {
    TavernHelper.createChatMessages([{
      name: '商人',
      is_user: false,
      mes: '💰 金币不足！'
    }]);
    return;
  }
  
  data.player.gold -= cost;
  data.inventory.push(itemName);
  saveGame(data);
  
  TavernHelper.createChatMessages([{
    name: '商人',
    is_user: false,
    mes: `✅ 购买了 ${itemName}！剩余金币：${data.player.gold}`
  }]);
}

// 设置主菜单按钮
function showMainMenu() {
  replaceScriptButtons([
    { name: '📊 查看状态', visible: true },
    { name: '💤 休息', visible: true },
    { name: '⚔️ 探险', visible: true },
    { name: '🏪 商店', visible: true },
    { name: '🎒 背包', visible: true }
  ]);
}

// 查看背包
function showInventory() {
  const data = getGameData();
  
  if (data.inventory.length === 0) {
    TavernHelper.createChatMessages([{
      name: '系统',
      is_user: false,
      mes: '🎒 背包是空的。'
    }]);
    return;
  }
  
  const itemsList = data.inventory.map((item, i) => `${i + 1}. ${item}`).join('\n');
  
  TavernHelper.createChatMessages([{
    name: '系统',
    is_user: false,
    mes: `🎒 **背包物品**\n${itemsList}`
  }]);
}

// 绑定按钮事件
eventOnButton('📊 查看状态', showStatus);
eventOnButton('💤 休息', rest);
eventOnButton('⚔️ 探险', explore);
eventOnButton('🏪 商店', () => {
  openShop();
});
eventOnButton('🎒 背包', showInventory);

// 商店按钮
eventOnButton('🧪 购买药水 (50G)', () => {
  buyItem('生命药水', 50);
});
eventOnButton('⚔️ 购买武器 (200G)', () => {
  buyItem('铁剑', 200);
});
eventOnButton('🛡️ 购买防具 (150G)', () => {
  buyItem('皮甲', 150);
});
eventOnButton('🚪 离开商店', () => {
  showMainMenu();
  TavernHelper.createChatMessages([{
    name: '商人',
    is_user: false,
    mes: '感谢惠顾！'
  }]);
});

// 初始化游戏
initGame();
showMainMenu();
console.log('RPG 系统已加载！');
```

### 2. 骰子系统

```javascript
// 骰子投掷系统
replaceScriptButtons([
  { name: '🎲 投掷 D6', visible: true },
  { name: '🎲 投掷 D20', visible: true },
  { name: '🎲 投掷 2D6', visible: true },
  { name: '🎲 自定义', visible: true }
]);

function rollDice(sides, count = 1) {
  const results = [];
  let total = 0;
  
  for (let i = 0; i < count; i++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    results.push(roll);
    total += roll;
  }
  
  const diceText = count === 1 
    ? `🎲 投掷 D${sides}: **${results[0]}**`
    : `🎲 投掷 ${count}D${sides}: [${results.join(', ')}] = **${total}**`;
  
  TavernHelper.createChatMessages([{
    name: '骰子',
    is_user: false,
    mes: diceText
  }]);
  
  return { results, total };
}

eventOnButton('🎲 投掷 D6', () => rollDice(6));
eventOnButton('🎲 投掷 D20', () => rollDice(20));
eventOnButton('🎲 投掷 2D6', () => rollDice(6, 2));
eventOnButton('🎲 自定义', () => {
  // 可以通过变量设置
  const sides = parseInt(getVariable('dice_sides') || '6');
  const count = parseInt(getVariable('dice_count') || '1');
  rollDice(sides, count);
});
```

---

## 自动化工具

### 1. 自动保存聊天记录

```javascript
// 自动保存聊天记录到变量
let messageCount = 0;

eventOn(TavernHelper.tavern_events.MESSAGE_RECEIVED, (data) => {
  messageCount++;
  
  // 每 10 条消息保存一次
  if (messageCount % 10 === 0) {
    const messages = TavernHelper.getChatMessages();
    const summary = messages.slice(-10).map(m => 
      `[${m.name}] ${m.mes}`
    ).join('\n');
    
    insertOrAssignVariable('last_10_messages', summary);
    console.log('已保存最近 10 条消息');
  }
});
```

### 2. 关键词触发器

```javascript
// 关键词触发器系统
const triggers = {
  '战斗': () => {
    console.log('检测到战斗！');
    TavernHelper.playAudio('battle.mp3');
    insertOrAssignVariable('in_battle', 'true');
  },
  '商店': () => {
    console.log('检测到商店！');
    replaceScriptButtons([
      { name: '购买', visible: true },
      { name: '出售', visible: true }
    ]);
  },
  '旅馆': () => {
    console.log('检测到旅馆！');
    const data = getGameData();
    data.player.hp = data.player.maxHp;
    saveGame(data);
  }
};

eventOn(TavernHelper.tavern_events.MESSAGE_RECEIVED, (data) => {
  const message = data.mes || '';
  
  for (const [keyword, action] of Object.entries(triggers)) {
    if (message.includes(keyword)) {
      action();
    }
  }
});
```

### 3. 定时提醒

```javascript
// 每 5 分钟提醒一次
setInterval(() => {
  const now = new Date();
  const time = now.toLocaleTimeString('zh-CN');
  
  console.log(`[${time}] 定时检查...`);
  
  // 检查某些条件
  const hp = getVariable('player_hp');
  if (hp && parseInt(hp) < 30) {
    TavernHelper.createChatMessages([{
      name: '系统提醒',
      is_user: false,
      mes: '⚠️ 注意：你的生命值过低！'
    }]);
  }
}, 5 * 60 * 1000);
```

---

## UI 增强

### 1. 动态按钮菜单

```javascript
// 多级菜单系统
const menus = {
  main: [
    { name: '🎮 游戏', visible: true },
    { name: '⚙️ 设置', visible: true },
    { name: '📚 帮助', visible: true }
  ],
  game: [
    { name: '⚔️ 战斗', visible: true },
    { name: '🗺️ 地图', visible: true },
    { name: '🎒 物品', visible: true },
    { name: '⬅️ 返回', visible: true }
  ],
  settings: [
    { name: '🔊 音效开关', visible: true },
    { name: '💾 保存游戏', visible: true },
    { name: '🔄 重置游戏', visible: true },
    { name: '⬅️ 返回', visible: true }
  ]
};

function showMenu(menuName) {
  if (menus[menuName]) {
    replaceScriptButtons(menus[menuName]);
    insertOrAssignVariable('current_menu', menuName);
  }
}

// 主菜单按钮
eventOnButton('🎮 游戏', () => showMenu('game'));
eventOnButton('⚙️ 设置', () => showMenu('settings'));
eventOnButton('📚 帮助', () => {
  TavernHelper.createChatMessages([{
    name: '帮助',
    is_user: false,
    mes: '这是一个示例脚本。使用按钮来导航。'
  }]);
});

// 返回按钮
eventOnButton('⬅️ 返回', () => showMenu('main'));

// 初始化
showMenu('main');
```

### 2. 进度条显示

```javascript
// 显示进度条
function showProgressBar(current, max, label = 'HP') {
  const percentage = Math.round((current / max) * 100);
  const barLength = 20;
  const filledLength = Math.round((current / max) * barLength);
  const emptyLength = barLength - filledLength;
  
  const bar = '█'.repeat(filledLength) + '░'.repeat(emptyLength);
  
  return `${label}: [${bar}] ${current}/${max} (${percentage}%)`;
}

// 使用示例
eventOnButton('显示状态', () => {
  const hp = parseInt(getVariable('player_hp') || 100);
  const maxHp = parseInt(getVariable('player_max_hp') || 100);
  const mp = parseInt(getVariable('player_mp') || 50);
  const maxMp = parseInt(getVariable('player_max_mp') || 50);
  
  const status = `
${showProgressBar(hp, maxHp, 'HP')}
${showProgressBar(mp, maxMp, 'MP')}
  `.trim();
  
  TavernHelper.createChatMessages([{
    name: '状态',
    is_user: false,
    mes: status
  }]);
});
```

---

## 数据管理

### 1. 数据导出导入

```javascript
// 导出所有游戏数据
function exportGameData() {
  const allVars = TavernHelper.getVariables();
  const gameVars = {};
  
  // 只导出游戏相关变量
  for (const [key, value] of Object.entries(allVars)) {
    if (key.startsWith('game_') || key.startsWith('rpg_')) {
      gameVars[key] = value;
    }
  }
  
  const exportData = JSON.stringify(gameVars, null, 2);
  console.log('导出数据:', exportData);
  
  // 保存到剪贴板（需要用户权限）
  navigator.clipboard.writeText(exportData).then(() => {
    TavernHelper.createChatMessages([{
      name: '系统',
      is_user: false,
      mes: '✅ 数据已复制到剪贴板！'
    }]);
  });
}

// 导入游戏数据
function importGameData(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    
    for (const [key, value] of Object.entries(data)) {
      insertOrAssignVariable(key, value);
    }
    
    TavernHelper.createChatMessages([{
      name: '系统',
      is_user: false,
      mes: '✅ 数据导入成功！'
    }]);
  } catch (error) {
    console.error('导入失败:', error);
    TavernHelper.createChatMessages([{
      name: '系统',
      is_user: false,
      mes: '❌ 数据导入失败！请检查格式。'
    }]);
  }
}

// 创建按钮
replaceScriptButtons([
  { name: '💾 导出数据', visible: true },
  { name: '📥 导入数据', visible: true }
]);

eventOnButton('💾 导出数据', exportGameData);
eventOnButton('📥 导入数据', () => {
  // 从变量读取要导入的数据
  const importJson = getVariable('import_data');
  if (importJson) {
    importGameData(importJson);
  } else {
    TavernHelper.createChatMessages([{
      name: '系统',
      is_user: false,
      mes: '请先设置 import_data 变量。'
    }]);
  }
});
```

### 2. 成就系统

```javascript
// 成就系统
const achievements = {
  first_battle: { name: '初次战斗', desc: '完成第一次战斗', unlocked: false },
  level_5: { name: '新手毕业', desc: '达到 5 级', unlocked: false },
  rich: { name: '土豪', desc: '拥有 1000 金币', unlocked: false },
  collector: { name: '收集家', desc: '背包有 20 个物品', unlocked: false }
};

function checkAchievements() {
  const data = getGameData();
  let newUnlocks = [];
  
  // 检查等级成就
  if (data.player.level >= 5 && !achievements.level_5.unlocked) {
    achievements.level_5.unlocked = true;
    newUnlocks.push(achievements.level_5);
  }
  
  // 检查金币成就
  if (data.player.gold >= 1000 && !achievements.rich.unlocked) {
    achievements.rich.unlocked = true;
    newUnlocks.push(achievements.rich);
  }
  
  // 检查物品成就
  if (data.inventory.length >= 20 && !achievements.collector.unlocked) {
    achievements.collector.unlocked = true;
    newUnlocks.push(achievements.collector);
  }
  
  // 显示新解锁的成就
  if (newUnlocks.length > 0) {
    const achieveText = newUnlocks.map(a => 
      `🏆 **${a.name}**\n${a.desc}`
    ).join('\n\n');
    
    TavernHelper.createChatMessages([{
      name: '成就解锁',
      is_user: false,
      mes: achieveText
    }]);
  }
  
  // 保存成就数据
  insertOrAssignVariable('achievements', JSON.stringify(achievements));
}

// 在关键操作后检查成就
eventOn(TavernHelper.tavern_events.MESSAGE_RECEIVED, () => {
  checkAchievements();
});
```

---

## 🎯 使用这些示例

1. **复制代码** - 选择你需要的示例
2. **粘贴到脚本** - 在 Tavern Helper 中创建新脚本
3. **运行测试** - 点击运行按钮
4. **自定义修改** - 根据你的需求调整代码

## 📚 更多资源

- [使用指南](./USAGE_GUIDE.md)
- [完整文档](https://n0vi028.github.io/JS-Slash-Runner-Doc/)
- [API 类型定义](./@types/)

---

**提示**: 这些示例可以组合使用，创造出更复杂的功能！
