const readlineSync = require('readline-sync');
const Game = require('./game_core');

const game = new Game();

function clearScreen() {
  console.log('\n'.repeat(50));
}

function displayScene() {
  const scene = game.getScene();
  
  console.log('='.repeat(60));
  console.log(`【${scene.title}】`);
  console.log('='.repeat(60));
  console.log('');
  
  const textLines = scene.text.split('\n');
  textLines.forEach(line => {
    if (line.trim() === '') {
      console.log('');
    } else {
      const wrappedLines = wrapText(line, 58);
      wrappedLines.forEach(wrappedLine => {
        console.log(`  ${wrappedLine}`);
      });
    }
  });
  
  console.log('');
  console.log('-'.repeat(60));
  
  if (scene.options && scene.options.length > 0) {
    console.log('  请选择：');
    console.log('');
    scene.options.forEach((option, index) => {
      const available = !option.condition || option.condition(game.flags);
      const prefix = available ? `  ${index + 1}. ` : `  ${index + 1}. [不可用] `;
      const optionText = option.text.replace(/\$\{girlName\}/g, game.girlName);
      console.log(prefix + optionText);
    });
    console.log('');
    console.log('='.repeat(60));
  } else {
    console.log('  游戏结束。');
    console.log('');
    console.log('='.repeat(60));
  }
}

function wrapText(text, maxWidth) {
  if (text.length <= maxWidth) {
    return [text];
  }
  
  const lines = [];
  let remaining = text;
  
  while (remaining.length > 0) {
    if (remaining.length <= maxWidth) {
      lines.push(remaining);
      break;
    }
    
    let breakPoint = maxWidth;
    for (let i = maxWidth; i > 0; i--) {
      if (remaining[i] === ' ' || remaining[i] === '，' || remaining[i] === '。' || 
          remaining[i] === '！' || remaining[i] === '？' || remaining[i] === '；' ||
          remaining[i] === '：' || remaining[i] === '”' || remaining[i] === '）') {
        breakPoint = i + 1;
        break;
      }
    }
    
    lines.push(remaining.substring(0, breakPoint));
    remaining = remaining.substring(breakPoint);
  }
  
  return lines;
}

function getValidChoice(maxOptions) {
  while (true) {
    const input = readlineSync.question('  请输入选项数字：');
    const choice = parseInt(input);
    
    if (isNaN(choice) || choice < 1 || choice > maxOptions) {
      console.log(`  请输入 1 到 ${maxOptions} 之间的数字。`);
      continue;
    }
    
    const scene = game.getScene();
    const option = scene.options[choice - 1];
    
    if (option.condition && !option.condition(game.flags)) {
      console.log('  这个选项目前不可用，请选择其他选项。');
      continue;
    }
    
    return choice - 1;
  }
}

function displayWelcome() {
  clearScreen();
  console.log('');
  console.log('╔══════════════════════════════════════════════════════════╗');
  console.log('║                                                          ║');
  console.log('║         ★  文字冒险游戏：拯救Lolita少女  ★            ║');
  console.log('║                                                          ║');
  console.log('╚══════════════════════════════════════════════════════════╝');
  console.log('');
  console.log('  故事简介：');
  console.log('');
  console.log('  你是一名转学生，刚来到这所重点高中。');
  console.log('  你注意到一个总是穿着Lolita洋装的少女，她总是一个人...');
  console.log('');
  console.log('  你发现她正在被霸凌，同时还遭受着家庭暴力...');
  console.log('  但你也发现，她似乎有着某种特殊的能力...');
  console.log('');
  console.log('  你的选择将决定她的命运，甚至...整个世界的命运。');
  console.log('');
  console.log('  按回车键开始游戏...');
  readlineSync.question('');
}

function main() {
  displayWelcome();
  
  while (true) {
    clearScreen();
    displayScene();
    
    const scene = game.getScene();
    
    if (!scene.options || scene.options.length === 0) {
      console.log('');
      console.log('  游戏已结束。');
      console.log('');
      console.log('  1. 重新开始游戏');
      console.log('  2. 退出游戏');
      console.log('');
      
      const input = readlineSync.question('  请选择：');
      
      if (input === '1') {
        game.resetGame();
        continue;
      } else {
        console.log('');
        console.log('  感谢游玩！');
        process.exit(0);
      }
    }
    
    const choice = getValidChoice(scene.options.length);
    game.chooseOption(choice);
  }
}

main();
