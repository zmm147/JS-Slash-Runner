import { initSlashAudio } from '@/slash_command/audio';
import { initSlashEventEmit } from '@/slash_command/event';
import { initSlashWhoAreYou } from '@/slash_command/who_are_you';

export function initSlashCommands() {
  initSlashEventEmit();
  initSlashAudio();
  initSlashWhoAreYou();
}
