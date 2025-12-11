import Phaser from "phaser";

export default class PreloadScene extends Phaser.Scene {
    constructor() {
        super("PreloadScene");
    }

    preload() {


        this.load.image('monster', 'assets/monster-cover.png');

        this.load.image('title', 'assets/title.png');

        this.load.image('background', 'assets/background.png');

        this.load.image('pauseBtn', 'assets/button-pause.png');

        this.load.spritesheet('startBtn', 'assets/button-start.png', {
            frameWidth: 400,
            frameHeight: 140
        });

        this.load.spritesheet('candies', 'assets/candy.png', {
            frameWidth: 90,
            frameHeight: 90
        });

        this.load.image('floor', 'assets/floor.png');

        this.load.image('gameover', 'assets/gameover.png');
    }

    create() {
        this.scene.start("MenuScene");
    }
}

