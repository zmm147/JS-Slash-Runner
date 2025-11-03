# 入门教程：5 分钟上手 Tavern Helper

## 第一步：安装扩展

1. 打开 SillyTavern
2. 进入 **扩展** → **扩展设置**
3. 找到并启用 **Tavern Helper**

## 第二步：创建你的第一个脚本

### 最简单的脚本

在 Tavern Helper 脚本编辑器中输入：

```javascript
console.log('Hello, Tavern Helper!');
```

点击运行，然后按 F12 打开控制台，你会看到输出。

### 创建一个按钮

```javascript
// 创建按钮
replaceScriptButtons([
  { name: '打招呼', visible: true }
]);

// 监听按钮点击
eventOnButton('打招呼', () => {
  TavernHelper.createChatMessages([{
    name: '助手',
    is_user: false,
    mes: '你好！我是通过脚本创建的消息 😊'
  }]);
});
```

运行后，你会在扩展面板中看到一个"打招呼"按钮，点击它会发送一条消息。

## 第三步：保存和使用数据

### 使用变量系统

```javascript
// 创建按钮
replaceScriptButtons([
  { name: '点击计数', visible: true },
  { name: '查看次数', visible: true },
  { name: '重置', visible: true }
]);

// 点击计数
eventOnButton('点击计数', () => {
  const count = parseInt(getVariable('click_count') || '0');
  const newCount = count + 1;
  insertOrAssignVariable('click_count', newCount.toString());
  
  console.log('已点击次数:', newCount);
});

// 查看次数
eventOnButton('查看次数', () => {
  const count = getVariable('click_count') || '0';
  
  TavernHelper.createChatMessages([{
    name: '计数器',
    is_user: false,
    mes: `你已经点击了 ${count} 次！`
  }]);
});

// 重置
eventOnButton('重置', () => {
  insertOrAssignVariable('click_count', '0');
  console.log('计数已重置');
});
```

这个脚本演示了如何：
- 创建多个按钮
- 保存和读取数据（通过变量系统）
- 向聊天窗口发送消息

## 第四步：响应事件

### 监听 AI 回复

```javascript
// 监听 AI 消息
eventOn(TavernHelper.tavern_events.MESSAGE_RECEIVED, (data) => {
  const message = data.mes || '';
  
  // 如果 AI 说了"你好"
  if (message.includes('你好')) {
    console.log('AI 向我打招呼了！');
  }
  
  // 统计消息数量
  const count = parseInt(getVariable('ai_message_count') || '0') + 1;
  insertOrAssignVariable('ai_message_count', count.toString());
  
  console.log(`这是第 ${count} 条 AI 消息`);
});
```

## 第五步：创建一个完整的小应用

### 简单的待办清单

```javascript
// ========================================
// 待办清单应用
// ========================================

// 初始化
function getTodos() {
  const data = getVariable('todos');
  return data ? JSON.parse(data) : [];
}

function saveTodos(todos) {
  insertOrAssignVariable('todos', JSON.stringify(todos));
}

function showTodos() {
  const todos = getTodos();
  
  if (todos.length === 0) {
    TavernHelper.createChatMessages([{
      name: '待办清单',
      is_user: false,
      mes: '📝 待办清单是空的！'
    }]);
    return;
  }
  
  const todoList = todos.map((todo, i) => 
    `${i + 1}. ${todo.done ? '✅' : '⬜'} ${todo.text}`
  ).join('\n');
  
  TavernHelper.createChatMessages([{
    name: '待办清单',
    is_user: false,
    mes: `📝 **我的待办事项**\n\n${todoList}`
  }]);
}

function addTodo() {
  const text = getVariable('new_todo_text');
  if (!text) {
    TavernHelper.createChatMessages([{
      name: '待办清单',
      is_user: false,
      mes: '❌ 请先设置 new_todo_text 变量！'
    }]);
    return;
  }
  
  const todos = getTodos();
  todos.push({ text, done: false });
  saveTodos(todos);
  
  deleteVariable('new_todo_text');
  
  TavernHelper.createChatMessages([{
    name: '待办清单',
    is_user: false,
    mes: `✅ 已添加: ${text}`
  }]);
  
  showTodos();
}

function toggleTodo() {
  const index = parseInt(getVariable('todo_index') || '1') - 1;
  const todos = getTodos();
  
  if (index < 0 || index >= todos.length) {
    TavernHelper.createChatMessages([{
      name: '待办清单',
      is_user: false,
      mes: '❌ 无效的待办事项编号！'
    }]);
    return;
  }
  
  todos[index].done = !todos[index].done;
  saveTodos(todos);
  
  showTodos();
}

function clearCompleted() {
  const todos = getTodos();
  const remaining = todos.filter(t => !t.done);
  saveTodos(remaining);
  
  TavernHelper.createChatMessages([{
    name: '待办清单',
    is_user: false,
    mes: '🗑️ 已清除完成的事项！'
  }]);
  
  showTodos();
}

// 设置按钮
replaceScriptButtons([
  { name: '📝 查看清单', visible: true },
  { name: '➕ 添加事项', visible: true },
  { name: '✅ 切换完成', visible: true },
  { name: '🗑️ 清除已完成', visible: true }
]);

// 绑定事件
eventOnButton('📝 查看清单', showTodos);
eventOnButton('➕ 添加事项', addTodo);
eventOnButton('✅ 切换完成', toggleTodo);
eventOnButton('🗑️ 清除已完成', clearCompleted);

console.log('待办清单应用已加载！');
console.log('使用方法:');
console.log('1. 点击"查看清单"查看所有待办事项');
console.log('2. 设置 new_todo_text 变量，然后点击"添加事项"');
console.log('3. 设置 todo_index 变量（1,2,3...），然后点击"切换完成"');
console.log('4. 点击"清除已完成"删除已完成的事项');

// 启动时显示清单
showTodos();
```

### 使用待办清单：

1. **查看清单**：点击"📝 查看清单"按钮
2. **添加事项**：
   - 在酒馆助手的变量管理器中，设置 `new_todo_text` 为 "买菜"
   - 点击"➕ 添加事项"按钮
3. **标记完成**：
   - 设置 `todo_index` 为 `1`（第一个事项）
   - 点击"✅ 切换完成"按钮
4. **清理**：点击"🗑️ 清除已完成"按钮

## 🎯 你学到了什么

✅ 如何创建和使用按钮  
✅ 如何保存和读取数据  
✅ 如何发送消息到聊天窗口  
✅ 如何监听事件  
✅ 如何创建完整的应用  

## 🚀 下一步

现在你已经掌握了基础，可以：

1. **查看示例** - [EXAMPLES.md](./EXAMPLES.md) 有更多实用脚本
2. **API 参考** - [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) 快速查找 API
3. **完整指南** - [USAGE_GUIDE.md](./USAGE_GUIDE.md) 深入学习所有功能
4. **在线文档** - https://n0vi028.github.io/JS-Slash-Runner-Doc/

## 💡 提示

- 按 **F12** 打开浏览器控制台查看日志
- 输入 `window.TavernHelper` 查看所有可用 API
- 变量会自动保存，即使刷新页面也不会丢失
- 所有脚本都在隔离的 iframe 中运行，保证安全性

## ❓ 常见问题

**Q: 按钮在哪里？**  
A: 按钮显示在 Tavern Helper 扩展面板中，打开扩展面板即可看到。

**Q: 如何调试脚本？**  
A: 使用 `console.log()` 输出信息，在浏览器控制台（F12）中查看。

**Q: 脚本运行后没反应？**  
A: 检查控制台是否有错误信息，确保语法正确。

**Q: 如何让脚本开机自动运行？**  
A: 将脚本设置为"全局脚本"或"角色脚本"，它们会在相应场景自动加载。

---

**🎉 恭喜！你已经学会了 Tavern Helper 的基础用法！**

现在开始创造属于你自己的脚本吧！
