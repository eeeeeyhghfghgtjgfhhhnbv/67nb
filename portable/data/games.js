/* 深渊游戏库 · 离线便携版内置游戏数据
   如需手工增删内置游戏，可编辑本文件；version 变化后下次打开会自动合并新增项。
   游戏文件均位于本目录同级的 games/ 或根目录，不访问网络。 */
window.ABYSS_PORTABLE_DATA = {
  version: '2027.01.03.1',
  games: [
    { id: 'tank-turmoil', name: '坦克动荡', author: '原创', category: '动作射击', tags: '坦克,射击,迷宫,双人', description: '1500×1000 宽道连通薄墙迷宫、6px墙厚、纯黑10秒子弹、可选超级人机与8人机大乱斗；玩家子弹可反弹打到自己，敌方子弹不误伤AI。', controls: 'W/S 前后 · A/D 转向 · 空格开火 · R 重开 · 1 开双人 · B 大乱斗 · G 超级人机', url: 'games/tank-turmoil.html' },
    { id: 'algorithm-arena', name: '算法对战 ARENA', author: '原创', category: '策略对战', tags: '算法,弹球,对战', description: '60 种算法弹球对战；每回合按运算结果发弹，可设压缩阈值、单方最高10000颗，弹球变多自动缩放全景，子弹过多自动暂停重置；支持自定义轮次/无限轮与数值碾压。', controls: '点击选择算法 → 开始对战', url: 'games/algorithm-arena.html' },
    { id: 'cell-evolution', name: '细胞进化·原始汤', author: '原创', category: '进化生存', tags: '进化,生存,养成,鱼类', description: '四路线进化、真实体长比例、物种专属贴图、鱼类演化阶梯与病毒雾团。', controls: 'WASD / 摇杆移动，自动分裂，点击节点进化', url: 'games/cell-evolution.html' },
    { id: 'weapon-battle', name: '武器对决', author: '原创', category: '自动对战', tags: '武器,自动对战,斗蛐蛐', description: '武器即角色，自动对战，选择队伍后开打。', controls: '选择队伍 → 开战', url: 'games/weapon-battle.html' },
    { id: 'shiroko-cat', name: '只狼小猫', author: '大肥鱼', category: '动作', tags: '弹反,动作,小猫', description: '只狼式弹反战斗，支持单机 AI 对战。', controls: 'A/D 移动 · J 斩击 · K 弹反', url: 'games/shiroko-cat.html' },
    { id: '2048', name: '2048', author: '开源', category: '益智', tags: '2048,益智,数字', description: '经典 2048，支持键盘、滑动和触屏。', controls: '方向键 / 滑动', url: 'games/2048/index.html' },
    { id: 'hextris', name: 'Hextris', author: '开源', category: '消除', tags: '消除,六边形,反应', description: '六边形消除小游戏。', controls: '方向键 / 点击旋转', url: 'games/hextris/index.html' },
    { id: 'gravity-flip-mobile', name: '重力翻转', author: '原创', category: '闯关', tags: '闯关,重力,跳跃', description: '翻转重力，在关卡中躲避障碍。', controls: '左右移动 · 翻转重力', url: 'games/gravity-flip-mobile.html' },
    { id: 'soku-mobile', name: '推箱子传送门', author: '原创', category: '解谜', tags: '推箱子,解谜,传送门', description: '带传送门的推箱子解谜。', controls: '方向键 / 触屏方向键', url: 'games/soku-mobile.html' },
    { id: 'abyss-defender-mobile', name: '深渊守卫者', author: '原创', category: '射击', tags: '射击,守卫,动作', description: '深渊守卫者移动版，抵御来袭敌人。', controls: '触屏方向与开火', url: 'games/abyss-defender-mobile.html' },
    { id: 'ball-battle', name: '球球对战', author: '原创', category: '休闲', tags: '弹球,对战,休闲', description: '弹球碰撞对战小游戏。', controls: '鼠标 / 触屏操作', url: 'games/ball-battle.html' },
    { id: 'fireworks-2027', name: '2027 跨年烟花', author: '原创', category: '休闲', tags: '烟花,跨年,互动', description: '2027 跨年烟花互动页，点击屏幕放烟花。', controls: '点击屏幕', url: '2027.html' },
    { id: 'mg-snake', name: '贪吃蛇', author: '原创', category: '休闲', tags: '贪吃蛇,街机,反应', description: '经典贪吃蛇：吃果实变长，撞墙或撞自己即结束，记录最高分。', controls: '方向键 / 触屏方向键 · R 重开', url: 'games/minigames.html?g=snake' },
    { id: 'mg-brick', name: '打砖块', author: '原创', category: '休闲', tags: '打砖块,弹球,街机', description: '挡板弹球打光所有砖块，清屏后自动换新一波。', controls: '◀▶ 移动 · 发射开球 · R 重开', url: 'games/minigames.html?g=brick' },
    { id: 'mg-tetris', name: '俄罗斯方块', author: '原创', category: '益智', tags: '俄罗斯方块,消除', description: '经典 7 种方块下落消除，支持旋转与一键落底。', controls: '◀▶ 移动 · ⟳ 旋转 · ▼ 加速 · ⤓ 落底', url: 'games/minigames.html?g=tetris' },
    { id: 'mg-shooter', name: '星际防线', author: '原创', category: '动作射击', tags: '射击,街机,太空', description: '操控飞船左右移动射击来袭敌机，3 条命。', controls: '◀▶ 移动 · 🔥 开火 · R 重开', url: 'games/minigames.html?g=shooter' },
    { id: 'mg-dodge', name: '陨石乱流', author: '原创', category: '休闲', tags: '躲避,生存,街机', description: '在越来越密的陨石雨中生存，活得越久分越高。', controls: '方向键 / 触屏方向键', url: 'games/minigames.html?g=dodge' },
    { id: 'mg-catcher', name: '接金币', author: '原创', category: '休闲', tags: '接物,反应', description: '接住金币加分，接到炸弹掉血，3 条命。', controls: '◀▶ 移动 · R 重开', url: 'games/minigames.html?g=catcher' },
    { id: 'mg-mole', name: '打地鼠', author: '原创', category: '休闲', tags: '打地鼠,反应,点击', description: '30 秒内点击冒头的地鼠，记录最高分。', controls: '点击地鼠', url: 'games/minigames.html?g=mole' },
    { id: 'mg-memory', name: '记忆翻牌', author: '原创', category: '益智', tags: '记忆,翻牌', description: '16 张牌 8 对水果，用最少步数全部配对。', controls: '点击翻牌 · R 重开', url: 'games/minigames.html?g=memory' },
    { id: 'mg-mines', name: '扫雷', author: '原创', category: '益智', tags: '扫雷,推理', description: '9×9 棋盘 10 颗雷，用标记插旗，翻开全部安全格即胜利。', controls: '点击翻开 · 🚩 标记 · R 重开', url: 'games/minigames.html?g=mines' },
    { id: 'mg-ttt', name: '井字棋', author: '原创', category: '益智', tags: '井字棋,棋类,AI', description: '和会算尽的电脑下井字棋，看你能不能赢。', controls: '点击落子 · R 重开', url: 'games/minigames.html?g=ttt' }
  ]
};
