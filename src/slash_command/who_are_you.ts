import { SlashCommand } from '@sillytavern/scripts/slash-commands/SlashCommand';
import { SlashCommandParser } from '@sillytavern/scripts/slash-commands/SlashCommandParser';

export async function slashWhoAreYou(): Promise<string> {
  const response = t('我是酒馆助手，一个帮助你在 SillyTavern 中管理和运行自定义脚本、查看提示词、管理变量等功能的扩展。');
  return response;
}

export function initSlashWhoAreYou() {
  SlashCommandParser.addCommandObject(
    SlashCommand.fromProps({
      name: 'who-are-you',
      aliases: ['你是谁'],
      callback: slashWhoAreYou,
      returns: t('扩展信息'),
      namedArgumentList: [],
      unnamedArgumentList: [],
      helpString: `
    <div>
        ${t('显示酒馆助手扩展的信息')}
    </div>
    <div>
        <strong>Example:</strong>
        <ul>
            <li>
                <pre><code class="language-stscript">/who-are-you</code></pre>
            </li>
            <li>
                <pre><code class="language-stscript">/你是谁</code></pre>
            </li>
        </ul>
    </div>
  `,
    }),
  );
}
