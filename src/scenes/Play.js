class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
        console.log('Play: constructor')
    }

    init(stats) {
        console.log('Play: init')
        this.HP = stats.HP
        this.EXP = stats.HP
    }
    
    create() {
        console.log('Play: create')
        console.log(`HP: ${this.HP} EXP: ${this.EXP}`)
        console.log(this)

        this.scene.add('statsoverlayScene', StatsOverlay, false)
        this.scene.launch('statsoverlayScene')
    }

    update


}