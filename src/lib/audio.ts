// Audio module — all sound features have been disabled.
// Stub exports are kept so existing imports compile without changes.

export function getAudioContext(): null { return null; }
export function isAudioMuted(): boolean { return true; }
export function toggleAudioMute(): void {}
export function addMuteListener(_cb: (muted: boolean) => void): () => void { return () => {}; }
export function stopAllAudio(): void {}
export function playIntroOnce(): void {}
export function playSwoosh(): void {}
export function playDing(): void {}
export function playTheme(_category?: string): void {}
