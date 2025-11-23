class Player {
    constructor(id, name, color) {
        this.id = id;
        this.name = name;
        this.color = color; // red, green, yellow, black (standard Chaturaji colors)
        this.timeLeft = 600; // 10 minutes in seconds
    }
}

module.exports = Player;
