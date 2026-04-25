const readlineSync = require('readline-sync');
const Game = require('./game_core');

const game = new Game();

function setConsoleEncoding() {
  try {
    if (process.platform === 'win32') {
      const { execSync } = require('child_process');
      try {
        execSync('chcp 65001', { stdio: 'ignore' });
      } catch (e) {
      }
    }
  } catch (e) {
  }
}

function clearScreen() {
  try {
    if (process.platform === 'win32') {
      console.log('\n'.repeat(30));
    } else {
      console.clear();
    }
  } catch (e) {
    console.log('\n'.repeat(30));
  }
}

function safeOutput(text) {
  try {
    console.log(text);
  } catch (e) {
    console.log(text.replace(/[^\x00-\x7F]/g, '?'));
  }
}

function displayScene() {
  let scene;
  try {
    scene = game.getScene();
  } catch (e) {
    safeOutput('  错误：无法获取场景信息。游戏将重新开始。');
    game.resetGame();
    scene = game.getScene();
  }
  
  safeOutput('='.repeat(60));
  safeOutput(`【${scene.title || '未知场景'}】`);
  safeOutput('='.repeat(60));
  safeOutput('');
  
  try {
    const textLines = scene.text.split('\n');
    textLines.forEach(line => {
      if (line.trim() === '') {
        safeOutput('');
      } else {
        const wrappedLines = wrapText(line, 58);
        wrappedLines.forEach(wrappedLine => {
          safeOutput(`  ${wrappedLine}`);
        });
      }
    });
  } catch (e) {
    safeOutput('  错误：显示文本时出现问题。');
  }
  
  safeOutput('');
  safeOutput('-'.repeat(60));
  
  if (scene.options && scene.options.length > 0) {
    safeOutput('  请选择：');
    safeOutput('');
    scene.options.forEach((option, index) => {
      try {
        const available = !option.condition || option.condition(game.flags);
        const prefix = available ? `  ${index + 1}. ` : `  ${index + 1}. [不可用] `;
        let optionText = option.text;
        try {
          optionText = optionText.replace(/\$\{girlName\}/g, game.girlName);
        } catch (e) {
        }
        safeOutput(prefix + optionText);
      } catch (e) {
        safeOutput(`  ${index + 1}. [选项加载错误]`);
      }
    });
    safeOutput('');
    safeOutput('='.repeat(60));
  } else {
    safeOutput('  游戏结束。');
    safeOutput('');
    safeOutput('='.repeat(60));
  }
}

function wrapText(text, maxWidth) {
  try {
    if (!text || text.length <= maxWidth) {
      return [text || ''];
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
  } catch (e) {
    return [text || ''];
  }
}

function getValidChoice(maxOptions) {
  while (true) {
    let input;
    try {
      input = readlineSync.question('  请输入选项数字：');
    } catch (e) {
      safeOutput('  输入错误，请重新输入。');
      continue;
    }
    
    if (input === null || input === undefined) {
      safeOutput('  输入无效，请重新输入。');
      continue;
    }
    
    input = input.trim();
    
    if (input === '') {
      safeOutput('  输入不能为空，请重新输入。');
      continue;
    }
    
    const choice = parseInt(input, 10);
    
    if (isNaN(choice)) {
      safeOutput(`  无效输入"${input}"，请输入 1 到 ${maxOptions} 之间的数字。`);
      continue;
    }
    
    if (choice < 1 || choice > maxOptions) {
      safeOutput(`  选项 ${choice} 超出范围，请输入 1 到 ${maxOptions} 之间的数字。`);
      continue;
    }
    
    let scene;
    try {
      scene = game.getScene();
    } catch (e) {
      safeOutput('  错误：无法获取场景信息。');
      continue;
    }
    
    if (!scene.options || !scene.options[choice - 1]) {
      safeOutput('  选项不存在，请重新选择。');
      continue;
    }
    
    const option = scene.options[choice - 1];
    
    try {
      if (option.condition && !option.condition(game.flags)) {
        safeOutput('  这个选项目前不可用，请选择其他选项。');
        continue;
      }
    } catch (e) {
      safeOutput('  检查选项条件时出错，请重新选择。');
      continue;
    }
    
    return choice - 1;
  }
}

function getEndingChoice() {
  while (true) {
    let input;
    try {
      input = readlineSync.question('  请选择：');
    } catch (e) {
      safeOutput('  输入错误，请重新输入。');
      continue;
    }
    
    if (input === null || input === undefined) {
      safeOutput('  输入无效，请重新输入。');
      continue;
    }
    
    input = input.trim();
    
    if (input === '1') {
      return 'restart';
    } else if (input === '2') {
      return 'exit';
    } else {
      safeOutput('  无效输入，请输入 1 或 2。');
    }
  }
}

function displayWelcome() {
  clearScreen();
  safeOutput('');
  safeOutput('╔══════════════════════════════════════════════════════════╗');
  safeOutput('║                                                          ║');
  safeOutput('║         ★  文字冒险游戏：拯救Lolita少女  ★            ║');
  safeOutput('║                                                          ║');
  safeOutput('╚══════════════════════════════════════════════════════════╝');
  safeOutput('');
  safeOutput('  故事简介：');
  safeOutput('');
  safeOutput('  你是一名转学生，刚来到这所重点高中。');
  safeOutput('  你注意到一个总是穿着Lolita洋装的少女，她总是一个人...');
  safeOutput('');
  safeOutput('  你发现她正在被霸凌，同时还遭受着家庭暴力...');
  safeOutput('  但你也发现，她似乎有着某种特殊的能力...');
  safeOutput('');
  safeOutput('  你的选择将决定她的命运，甚至...整个世界的命运。');
  safeOutput('');
  safeOutput('  按回车键开始游戏...');
  
  try {
    readlineSync.question('');
  } catch (e) {
    safeOutput('  开始游戏...');
  }
}

function main() {
  setConsoleEncoding();
  
  while (true) {
    try {
      displayWelcome();
      
      while (true) {
        clearScreen();
        displayScene();
        
        let scene;
        try {
          scene = game.getScene();
        } catch (e) {
          safeOutput('  错误：无法获取场景信息，游戏将重新开始。');
          game.resetGame();
          break;
        }
        
        if (!scene.options || scene.options.length === 0) {
          safeOutput('');
          safeOutput('  游戏已结束。');
          safeOutput('');
          safeOutput('  1. 重新开始游戏');
          safeOutput('  2. 退出游戏');
          safeOutput('');
          
          const choice = getEndingChoice();
          
          if (choice === 'restart') {
            game.resetGame();
            break;
          } else {
            safeOutput('');
            safeOutput('  感谢游玩！');
            process.exit(0);
          }
        }
        
        const choice = getValidChoice(scene.options.length);
        
        try {
          const result = game.chooseOption(choice);
          if (!result) {
            safeOutput('  选择无效，请重新选择。');
            try {
              readlineSync.question('  按回车键继续...');
            } catch (e) {}
          }
        } catch (e) {
          safeOutput('  处理选择时出错：' + e.message);
          safeOutput('  游戏将重新开始。');
          game.resetGame();
          break;
        }
      }
    } catch (e) {
      safeOutput('');
      safeOutput('  游戏发生严重错误：' + e.message);
      safeOutput('  游戏将重新开始...');
      try {
        readlineSync.question('  按回车键继续...');
      } catch (e) {}
      game.resetGame();
    }
  }
}

process.on('uncaughtException', (err) => {
  safeOutput('');
  safeOutput('  未捕获的异常：' + err.message);
  safeOutput('  游戏将退出。');
  process.exit(1);
});

process.on('SIGINT', () => {
  safeOutput('');
  safeOutput('');
  safeOutput('  游戏已中断。');
  safeOutput('  感谢游玩！');
  process.exit(0);
});

main();
