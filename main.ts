controller.right.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.startBrake(プレイヤー, 100)
})
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.dampJump(プレイヤー, 0.5)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.accelerate(プレイヤー, 1, 60)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.jump(プレイヤー, 210)
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.startBrake(プレイヤー, 100)
})
function プレイヤースプライトの減速の調整 () {
    sideScroller.stepBrake(プレイヤー)
}
function プレイヤー初期化 () {
    スプライトの配置位置 = enemySpawner.findPlacementLocation(0, sprites.builtin.brick)
    if (スプライトの配置位置.row >= 0) {
        プレイヤー = sprites.create(img`
            . . . . . . f f f f f f . . . . 
            . . . . f f e e e e f 2 f . . . 
            . . . f f e e e e f 2 2 2 f . . 
            . . . f e e e f f e e e e f . . 
            . . . f f f f e e 2 2 2 2 e f . 
            . . . f e 2 2 2 f f f f e 2 f . 
            . . f f f f f f f e e e f f f . 
            . . f f e 4 4 e b f 4 4 e e f . 
            . . f e e 4 d 4 1 f d d e f . . 
            . . . f e e e 4 d d d d f . . . 
            . . . . f f e e 4 4 4 e f . . . 
            . . . . . 4 d d e 2 2 2 f . . . 
            . . . . . e d d e 2 2 2 f . . . 
            . . . . . f e e f 4 5 5 f . . . 
            . . . . . . f f f f f f . . . . 
            . . . . . . . f f f . . . . . . 
            `, SpriteKind.Player)
        プレイヤー.ay = 420
        scene.cameraFollowSprite(プレイヤー)
        tiles.placeOnTile(プレイヤー, スプライトの配置位置)
    }
}
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.accelerate(プレイヤー, -1, 60)
})
function 敵スプライトのスポーン (タイル座標: tiles.Location) {
    tiles.setTileAt(タイル座標, assets.tile`transparency16`)
    敵 = sprites.create(img`
        ........................
        ........................
        ........................
        ........................
        ..........ffff..........
        ........ff1111ff........
        .......fb111111bf.......
        .......f1111111df.......
        ......fd1111111ddf......
        ......fd111111dddf......
        ......fd111ddddddf......
        ......fd1dfbddddbf......
        ......fbddfcdbbbcf......
        .......f11111bbcf.......
        .......f1b1fffff........
        .......fbfc111bf........
        ........ff1b1bff........
        .........fbfbfff.f......
        ..........ffffffff......
        ............fffff.......
        ........................
        ........................
        ........................
        ........................
        `, SpriteKind.Enemy)
    敵.vx = -10
    敵.ay = 420
    tiles.placeOnTile(敵, タイル座標)
}
function スポーン用タイルの設置 () {
    タイルの配置位置 = enemySpawner.findPlacementLocation(11, sprites.builtin.brick)
    if (タイルの配置位置.row >= 0) {
        tiles.setTileAt(タイルの配置位置, sprites.jewels.jewel3)
    }
}
function タイルマップ初期化 () {
    tiles.setCurrentTilemap(tilemap`レベル1`)
    列 = 0
    while (列 < 50) {
        行 = randint(4, 7)
        for (let index = 0; index < randint(2, 4); index++) {
            tiles.setTileAt(tiles.getTileLocation(列, 7), assets.tile`transparency16`)
            タイル座標 = tiles.getTileLocation(列, 行)
            tiles.setTileAt(タイル座標, sprites.builtin.brick)
            tiles.setWallAt(タイル座標, true)
            列 += 1
        }
    }
}
function プレイヤースプライトのジャンプ中の移動の調整 () {
    if (controller.left.isPressed()) {
        sideScroller.accelerate(プレイヤー, -1, 20)
    } else if (controller.right.isPressed()) {
        sideScroller.accelerate(プレイヤー, 1, 20)
    }
}
function プレイヤースプライトの穴に落下の判定 () {
    if (プレイヤー.tilemapLocation().row >= 7) {
        game.gameOver(false)
    }
}
let 探索用タイル座標: tiles.Location = null
let プレイヤーのタイル座標の列 = 0
let タイル座標: tiles.Location = null
let 行 = 0
let 列 = 0
let タイルの配置位置: tiles.Location = null
let 敵: Sprite = null
let スプライトの配置位置: tiles.Location = null
let プレイヤー: Sprite = null
タイルマップ初期化()
プレイヤー初期化()
スポーン用タイルの設置()
game.onUpdate(function () {
    enemySpawner.reverseEnemiesOnWall()
    enemySpawner.destroyEnemiesInPit(6)
    プレイヤースプライトのジャンプ中の移動の調整()
    プレイヤースプライトの減速の調整()
    プレイヤースプライトの穴に落下の判定()
    プレイヤーのタイル座標の列 = プレイヤー.tilemapLocation().column
    行 = 0
    for (let index = 0; index < 7; index++) {
        探索用タイル座標 = tiles.getTileLocation(プレイヤーのタイル座標の列 + 5, 行)
        if (tiles.tileAtLocationEquals(探索用タイル座標, sprites.jewels.jewel3)) {
            敵スプライトのスポーン(探索用タイル座標)
        }
        行 += 1
    }
})
