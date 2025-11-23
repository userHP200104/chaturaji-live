class SoundManager {
    constructor() {
        this.sounds = {
            move: new Audio('https://assets.mixkit.co/active_storage/sfx/2073/2073-preview.mp3'), // Click
            capture: new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'), // Thud
            start: new Audio('https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'), // Bell
            win: new Audio('https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3'), // Success
        };

        // Preload
        Object.values(this.sounds).forEach(audio => {
            audio.volume = 0.5;
            audio.load();
        });
    }

    play(soundName) {
        const audio = this.sounds[soundName];
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log('Audio play failed:', e));
        }
    }
}

export default new SoundManager();
