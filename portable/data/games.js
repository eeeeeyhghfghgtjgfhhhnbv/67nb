/* 深渊游戏库 · 离线便携版内置游戏数据
   如需手工增删内置游戏，可编辑本文件；version 变化后下次打开会自动合并新增项。
   游戏文件均位于本目录同级的 games/ 或根目录，不访问网络。 */
window.ABYSS_PORTABLE_DATA = {
  version: '2027.01.02.1',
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
    { id: 'fireworks-2027', name: '2027 跨年烟花', author: '原创', category: '休闲', tags: '烟花,跨年,互动', description: '2027 跨年烟花互动页，点击屏幕放烟花。', controls: '点击屏幕', url: '2027.html' }
  ]
};
