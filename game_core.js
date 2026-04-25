class Game {
  constructor() {
    this.currentScene = 'start';
    this.flags = {
      metGirl: false,
      knowsAboutBullying: false,
      knowsAboutAbuse: false,
      discoveredPower: false,
      bondedWithGirl: false,
      savedWorld: false
    };
    this.girlName = '小晴';
    this.playerName = '你';
    this.history = [];
  }

  getScene() {
    return this.scenes[this.currentScene];
  }

  chooseOption(optionIndex) {
    const scene = this.getScene();
    if (!scene.options || optionIndex >= scene.options.length) {
      return false;
    }

    const option = scene.options[optionIndex];
    if (option.condition && !option.condition(this.flags)) {
      return false;
    }

    if (option.flag) {
      this.flags[option.flag] = true;
    }

    if (option.action) {
      option.action(this.flags, this);
    }

    this.history.push({
      scene: this.currentScene,
      option: optionIndex
    });

    this.currentScene = option.next;
    return true;
  }

  resetGame() {
    this.currentScene = 'start';
    this.flags = {
      metGirl: false,
      knowsAboutBullying: false,
      knowsAboutAbuse: false,
      discoveredPower: false,
      bondedWithGirl: false,
      savedWorld: false
    };
    this.history = [];
  }

  get scenes() {
    const flags = this.flags;
    const girlName = this.girlName;
    
    return {
      start: {
        title: '序章',
        text: `你是一名转学生，刚来到这所重点高中。第一天上学，你就注意到了一个特别的女孩。

她总是穿着可爱的Lolita洋装，却总是一个人坐在角落，低着头不敢看任何人。

她的名字叫${girlName}，是你的同班同学。

今天下午放学，你看到几个男生围着她，说着难听的话...`,
        options: [
          {
            text: '上前帮助她',
            next: 'help_girl',
            flag: 'metGirl'
          },
          {
            text: '假装没看到，绕道走',
            next: 'ignore_girl'
          }
        ]
      },

      help_girl: {
        title: '勇敢的第一步',
        text: `你快步走过去，挡在${girlName}面前。

"喂，你们在干什么？"你的声音比你想象的更坚定。

那几个男生愣了一下，然后看到你只是一个新来的转学生，又嚣张起来。

"关你屁事，新来的别多管闲事！"

${girlName}抬起头，你看到她眼眶红红的，脸上还有泪痕。`,
        options: [
          {
            text: '强硬地和他们对峙',
            next: 'confrontation'
          },
          {
            text: `拉着${girlName}跑开`,
            next: 'run_away',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      ignore_girl: {
        title: '内心的挣扎',
        text: `你绕道走开了，但心里很不舒服。

第二天，你在走廊上又看到了${girlName}。这次她一个人在哭，身上的Lolita洋装有些脏，好像被人泼了什么东西。

她看到你在看她，赶紧低下头，想快步走开，却不小心撞到了你。

"对...对不起！"她惊慌地道歉，不敢看你的眼睛。`,
        options: [
          {
            text: '关心地问她怎么了',
            next: 'show_concern',
            flag: 'metGirl',
            action: (f, game) => { f.bondedWithGirl = true; }
          },
          {
            text: '冷淡地说没关系',
            next: 'cold_response'
          }
        ]
      },

      confrontation: {
        title: '对峙',
        text: `你毫不退缩地盯着为首的男生："再不走我就告诉老师了！"

那个男生冷笑："告诉老师？你以为我们会怕吗？"

他推了你一下，你一个踉跄差点摔倒。

就在这时，${girlName}突然挡在你面前，眼神里满是恐惧，但声音却在颤抖："别...别伤害他..."

你看到她的手在发光，很微弱，但确实在发光...`,
        options: [
          {
            text: '注意到她的异常',
            next: 'notice_power',
            flag: 'discoveredPower'
          },
          {
            text: '拉着她离开',
            next: 'run_away_safe',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      run_away: {
        title: '逃离',
        text: `你拉起${girlName}的手，不顾一切地跑起来。

"喂！别跑！"身后传来男生们的叫喊声。

你们跑啊跑，直到跑进一条僻静的小巷，确定没有人追上来才停下来。

${girlName}喘着气，低着头："谢...谢谢你..."

她的手还被你握着，你感觉到一种奇怪的温暖，好像有什么能量从她手中传递过来...`,
        options: [
          {
            text: '问她为什么被欺负',
            next: 'ask_about_bullying',
            flag: 'knowsAboutBullying'
          },
          {
            text: '问她手上的感觉是什么',
            next: 'ask_about_power',
            flag: 'discoveredPower'
          }
        ]
      },

      notice_power: {
        title: '异样的光芒',
        text: `你注意到${girlName}的手在发光，虽然很微弱，但在阳光下清晰可见。

"你的手..."你惊讶地说。

${girlName}立刻把手藏到身后，眼神惊慌："没...没有！你看错了！"

她的反应让你更加确信刚才看到的不是幻觉。

但就在这时，那几个男生又围了上来，这次他们似乎更生气了...`,
        options: [
          {
            text: '挡在她身前',
            next: 'protect_her',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      protect_her: {
        title: '挺身而出',
        text: `你挡在${girlName}身前，做好了被打的准备。

但就在那个男生的拳头要打到你的时候，奇迹发生了。

${girlName}突然爆发，全身都发出蓝色的光芒，一股强大的能量波将那几个男生震飞了出去！

你惊讶地看着她，她的眼睛在发光，头发也无风自动。

"别...伤害...他..."她的声音带着一种奇怪的回声。

那几个男生吓坏了，爬起来就跑。

光芒渐渐消失，${girlName}晕倒在你怀里。`,
        options: [
          {
            text: '带她去安全的地方',
            next: 'take_her_safe',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      cold_response: {
        title: '冷漠的代价',
        text: `"没关系。"你冷淡地说，然后走开了。

但你走了几步，又忍不住回头看。

${girlName}还站在原地，低着头，肩膀在微微颤抖。

你心里有些后悔，但还是继续走了。

然而，接下来的几天，你总是会想起她的样子...

你决定...`,
        options: [
          {
            text: '去找她道歉，问她情况',
            next: 'apologize_and_help',
            flag: 'metGirl',
            action: (f, game) => { f.bondedWithGirl = true; }
          },
          {
            text: '继续不管，但心里很在意',
            next: 'bad_ending_guilt'
          }
        ]
      },

      ask_about_bullying: {
        title: '了解真相',
        text: `${girlName}沉默了很久，才慢慢开口。

"他们...他们说我穿得奇怪，说我是变态..."

"但我没有！我只是喜欢这些衣服而已..."

她的眼泪掉了下来，你看到她手腕上有淤青，不像是同学欺负造成的。

"还有...家里..."她欲言又止。`,
        options: [
          {
            text: '问她家里发生了什么',
            next: 'ask_about_home',
            flag: 'knowsAboutAbuse'
          },
          {
            text: '先安慰她，说以后会保护她',
            next: 'promise_protect'
          }
        ]
      },

      ask_about_power: {
        title: '超能力的觉醒',
        text: `"你说这个..."${girlName}犹豫了一下，伸出手。

这次你清楚地看到了，她的掌心有微弱的蓝色光芒在闪烁。

"我不知道这是什么..."她的声音带着哭腔，"自从...自从爸爸开始打我之后，就出现了..."

"有时候我很害怕或者很生气的时候，它就会出现...我控制不了它..."

"他们说我是怪物..."`,
        options: [
          {
            text: '告诉她这不是怪物，是超能力',
            next: 'comfort_about_power',
            flag: 'knowsAboutAbuse'
          }
        ]
      },

      ask_about_home: {
        title: '家庭暴力',
        text: `${girlName}沉默了很久，才开始说。

"我爸爸...他喝酒，喝多了就会打我和妈妈..."

"妈妈去年...妈妈去年走了，再也没有回来..."

"现在就我和爸爸住在一起...他不高兴的时候就会...就会..."

她再也说不下去了，哭了起来。

你看到她手腕和手臂上的淤青，心里一阵心疼。`,
        options: [
          {
            text: '抱着她安慰她',
            next: 'hug_comfort',
            action: (f, game) => { f.bondedWithGirl = true; }
          },
          {
            text: '问她那个能力和这些事有没有关系',
            next: 'ask_power_connection',
            flag: 'discoveredPower'
          }
        ]
      },

      comfort_about_power: {
        title: '理解与接纳',
        text: `"这不是怪物，${girlName}。"你认真地说，"这是超能力！"

"超...超能力？"她惊讶地看着你。

"对！就像漫画里的那样！"你说，"你可以控制它，用它来帮助别人，保护自己！"

她的眼睛里第一次闪过希望的光芒："真...真的吗？我不是怪物？"

"当然不是！"你坚定地说。

她看着你，眼泪又流了下来，但这次是感动的眼泪。

"谢谢你...从来没有人对我说过这样的话..."`,
        options: [
          {
            text: '问她这个能力是怎么觉醒的',
            next: 'ask_power_origin'
          }
        ]
      },

      hug_comfort: {
        title: '温暖的拥抱',
        text: `你轻轻地抱住${girlName}，她的身体一开始有些僵硬，然后放松下来，在你怀里大哭。

"别怕，有我在。"你轻声说。

她抱得更紧了："我...我好害怕..."

"每天晚上我都在想，妈妈在哪里，她为什么不回来..."

"我好想离开这个地方...但我没有钱，也没有地方去..."

"还有...还有那个能力...我控制不了它..."`,
        options: [
          {
            text: '问她关于那个能力的事',
            next: 'ask_power_from_hug',
            flag: 'discoveredPower',
            action: (f, game) => { f.bondedWithGirl = true; }
          },
          {
            text: '告诉她你会帮她想办法',
            next: 'offer_help_future'
          }
        ]
      },

      ask_power_origin: {
        title: '能力的起源',
        text: `"是在三个月前..."${girlName}开始说。

"那天爸爸喝多了，打我打得特别凶...我以为我会死..."

"我很害怕，也很生气，然后...然后我的手就开始发光，然后爸爸就被弹开了..."

"从那以后，只要我情绪波动很大的时候，它就会出现..."

"我控制不了它，我害怕会伤害到别人..."

"而且...而且我发现了一件很可怕的事..."`,
        options: [
          {
            text: '问她是什么事',
            next: 'ask_scary_thing'
          },
          {
            text: '安慰她，说可以一起想办法',
            next: 'comfort_together',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      ask_scary_thing: {
        title: '可怕的发现',
        text: `"我...我发现这个能力好像和我的生命绑定在一起..."${girlName}说。

"如果我...如果我死了...这个能力就会失控..."

"它会爆发，释放出所有的能量..."

"我...我梦到过...那会很可怕..."

"所以...所以我不能死...但我也不想活..."

她的眼泪流了下来："我好矛盾...我不知道该怎么办..."

"而且...而且最近我经常做同一个梦..."

"梦里有个声音在呼唤我，说世界需要我...但代价是...我的生命..."`,
        options: [
          {
            text: '告诉她你相信她，愿意帮她',
            next: 'believe_her',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      believe_her: {
        title: '信任的力量',
        text: `"我相信你，${girlName}。"你说。

"而且，我们不需要用你的生命来拯救世界。"

"我们可以一起找到其他方法！"

她惊讶地看着你："真...真的吗？"

"当然是真的！"你说，"我们先从控制你的能力开始。"

"然后一起调查那个梦到底是什么意思。"

她的眼睛里闪过希望的光芒："谢谢你...我...我好久没有这么期待过了..."

就在这时，你们感觉到地面微微震动了一下...`,
        options: [
          {
            text: '问她有没有感觉到什么',
            next: 'ask_earthquake_feeling',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      ask_earthquake_feeling: {
        title: '异常的感知',
        text: `${girlName}的脸色变得苍白："是...是那个能量..."

"就是...就是我在梦里感觉到的那种能量..."

"它越来越近了..."

"而且...而且有什么东西在呼唤我..."

她看起来很害怕，但同时也有一种奇怪的坚定。

"我...我想去看看..."`,
        options: [
          {
            text: '告诉她你会陪她一起去',
            next: 'go_together',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      go_together: {
        title: '共同的旅程',
        text: `"我陪你一起去。"你说。

"真...真的吗？"她问，眼里满是感激。

"当然。"你说，"我们是朋友，不是吗？"

她的眼泪流了下来，但这次是幸福的眼泪："朋友...我...我终于有朋友了..."

你们按照${girlName}的指引，来到了城市边缘的一个废弃工厂。

这里散发着一股奇怪的能量，让你们都感到不安。

"就是这里..."${girlName}小声说，"那个声音...从里面传来..."`,
        options: [
          {
            text: '和她一起进去',
            next: 'enter_factory',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      enter_factory: {
        title: '废弃工厂',
        text: `你们走进废弃工厂，里面弥漫着灰尘和腐朽的气息。

越往里走，那股奇怪的能量就越强。

然后，你们看到了它。

一个巨大的、由黑暗能量组成的球体，悬浮在工厂中央。

它在旋转，在脉动，仿佛有生命一般。

"这...这是什么？"你惊讶地问。

${girlName}的身体开始发光，她的眼睛也变成了蓝色。

"它...它是地球的意识..."

"它在痛苦...因为人类一直在伤害它..."

"它准备...准备自我毁灭...带着整个人类一起..."`,
        options: [
          {
            text: '问她该怎么办',
            next: 'ask_what_to_do',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      ask_what_to_do: {
        title: '最终的选择',
        text: `"我需要...我需要和它融合..."${girlName}说。

"但...但不是用我的生命..."

"而是用...用我的心..."

"用我的爱和善意..."

"但这很危险..."

"如果我的心中有任何负面情绪...如果我有任何犹豫..."

"它就会失控..."

她看着你："你...你愿意帮我吗？"

"帮我保持内心的平静..."

"帮我记住...什么是爱..."`,
        options: [
          {
            text: '告诉她你会一直陪着她',
            next: 'final_act',
            flag: 'savedWorld',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      final_act: {
        title: '拯救世界',
        text: `${girlName}走向那个黑色的球体，你紧紧握住她的手。

"别怕，${girlName}。"你说，"我在这儿。"

她对你笑了笑，那是你见过的最美的笑容。

然后，她闭上眼睛，开始发光。

蓝色的光芒从她身上散发出来，越来越亮，越来越强。

那个黑色的球体开始震动，开始反应。

它的黑色开始褪去，变成了深蓝色，然后是浅蓝色，最后变成了温暖的金色。

你感觉到一股巨大的、温暖的能量包围了你们。

然后，一切都平静了下来。

${girlName}倒在你怀里，脸色苍白，但还活着。

"成...成功了..."她虚弱地说，然后昏了过去。

你抱着她，看着那个金色的球体渐渐消散，化为光芒消失在空气中。

你知道，世界得救了。`,
        options: [
          {
            text: '带她去安全的地方',
            next: 'good_ending',
            action: (f, game) => { f.savedWorld = true; }
          }
        ]
      },

      good_ending: {
        title: '美好的结局',
        text: `你把${girlName}送到了医院，她在那里住了几天，身体慢慢恢复。

在你和医生的帮助下，她终于鼓起勇气报警，她的爸爸被逮捕了。

她被送到了福利院，但她知道，她不再是一个人了。

你每天都会来看她，陪她说话，帮她练习控制能力。

她的能力越来越强，也越来越稳定。

她不再害怕自己的能力，而是学会了用它来帮助别人。

几个月后，奇怪的事情没有再发生。世界恢复了平静。

${girlName}站在你身边，穿着她最喜欢的Lolita洋装，脸上带着幸福的笑容。

"谢谢你..."她说，"谢谢你拯救了我..."

"不，${girlName}。"你说，"是你拯救了世界..."

"也是你...拯救了我..."

她的眼睛湿润了，但这次是幸福的眼泪。

你们看着夕阳，手牵着手，知道未来还有很多挑战等着你们。

但你们也知道，只要在一起，就没有什么是克服不了的。

【好结局 - 光明的未来】`,
        options: [
          {
            text: '重新开始游戏',
            next: 'start',
            action: (f, game) => { game.resetGame(); }
          }
        ]
      },

      bad_ending_guilt: {
        title: '悔恨的结局',
        text: `你最终还是没有去找${girlName}。

几天后，你听到了一个消息：${girlName}跳楼自杀了。

她留下了一封遗书，说她实在受不了了，这个世界没有任何值得她留恋的东西。

你听到这个消息时，如遭雷击。

你本可以帮她的...你本可以做些什么的...

但你没有。

这个愧疚会伴随你一生。

几个月后，奇怪的事情开始发生。世界各地出现了自然灾害，科学家们无法解释。

你不知道的是，${girlName}的能力在她死后失控，引发了连锁反应...

而这一切，本是可以避免的。

【坏结局 - 悔恨终身】`,
        options: [
          {
            text: '重新开始',
            next: 'start',
            action: (f, game) => { game.resetGame(); }
          }
        ]
      },

      take_her_safe: {
        title: '危机过后',
        text: `你抱着${girlName}，找了一个僻静的公园长椅让她躺下。

过了一会儿，她醒了过来。

"我...我刚才怎么了？"她茫然地问。

"你...你发出了很强的光，把那些人都震飞了。"你说。

她的脸色变得苍白："我...我又失控了？我有没有伤害到你？"

"没有，你保护了我。"你说。

她看着你，眼泪流了下来："对不起...我控制不了它..."`,
        options: [
          {
            text: '安慰她，说这不是她的错',
            next: 'comfort_after_outburst',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      comfort_after_outburst: {
        title: '安慰与理解',
        text: `"这不是你的错，${girlName}。"你说，"你只是想保护我而已。"

"但我失控了..."她小声说。

"那又怎样？"你说，"你保护了我，这才是最重要的。"

"而且，如果你能学会控制这个能力，你就能用它来帮助更多人！"

她看着你，眼里闪过一丝希望："真...真的吗？我可以做到吗？"

"当然可以！"你坚定地说。`,
        options: [
          {
            text: '提议一起练习控制能力',
            next: 'ask_power_origin',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      show_concern: {
        title: '伸出援手',
        text: `"你还好吗？"你问。

${girlName}愣了一下，似乎很久没有人问过她这句话了。

她的眼泪一下子涌了出来："我...我没事..."

但她的表情明明在说她有事。她的洋装上有咖啡渍，手腕上还有隐约的淤青。

"你的手..."你注意到了那些淤青。

她赶紧把手藏到身后："没...没什么..."`,
        options: [
          {
            text: '坚持问她发生了什么',
            next: 'ask_about_bruises',
            flag: 'knowsAboutAbuse'
          },
          {
            text: '不再追问，但表示愿意帮助她',
            next: 'offer_help',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      ask_about_bruises: {
        title: '真相大白',
        text: `${girlName}下意识地捂住手腕，眼神躲闪。

"没...没什么...是我自己不小心..."

但你看得出来，那绝对不是不小心造成的。

"告诉我。"你认真地说，"我想帮你。"

她看着你，沉默了很久，终于哭了出来。

"是我爸爸...他喝酒了就会打人...妈妈走了以后，他就只打我了..."`,
        options: [
          {
            text: '温柔地安慰她',
            next: 'gentle_comfort',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      gentle_comfort: {
        title: '温柔的安慰',
        text: `你轻轻地拍着${girlName}的背，让她尽情哭泣。

"哭吧，把所有的委屈都哭出来。"你说。

她哭了很久，情绪才渐渐平复下来。

"谢谢你..."她小声说，"我感觉好多了。"

"那就好。"你说。

她看着你，犹豫了一下："我...我有件事想告诉你..."

"什么事？"

她伸出手，掌心发出微弱的蓝色光芒。`,
        options: [
          {
            text: '惊讶但表示理解',
            next: 'surprised_but_understanding',
            flag: 'discoveredPower',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      surprised_but_understanding: {
        title: '理解与接纳',
        text: `"哇！"你惊讶地说，"这是超能力吗？"

${girlName}低下头："你...你不觉得可怕吗？"

"可怕？为什么要可怕？"你说，"这很酷啊！"

"酷？"她惊讶地抬起头。

"当然酷！"你说，"就像漫画里的角色一样！你可以控制它吗？"

她摇摇头："我...我控制不了它..."

"它总是在我情绪激动的时候自己出现..."`,
        options: [
          {
            text: '说可以一起练习控制',
            next: 'ask_power_origin',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      apologize_and_help: {
        title: '真诚的道歉',
        text: `你找到${girlName}，她看到你时有些惊讶和害怕。

"对不起，那天我..."你不知道该怎么说。

但她似乎明白了你的意思，低下头："没关系...你没有义务帮我..."

"不，有关系。"你说，"我想了解你的情况，想帮你。"

她抬起头，眼里满是疑惑："为什么？你为什么要帮我？"

"因为..."你想了想，"因为你不该被这样对待。"`,
        options: [
          {
            text: '问她发生了什么事',
            next: 'ask_full_story',
            flag: 'knowsAboutBullying',
            action: (f, game) => { f.knowsAboutAbuse = true; }
          }
        ]
      },

      ask_full_story: {
        title: '完整的故事',
        text: `${girlName}沉默了很久，才开始讲述。

她从初中开始就因为穿着Lolita而被嘲笑、孤立。

她的妈妈在一年前不堪忍受家暴而离开了，再也没有回来。

从那以后，她爸爸的家暴变本加厉。

三个月前，她第一次发现自己有奇怪的能力。

"我控制不了它..."她哭着说，"我害怕它，也害怕自己..."

"你...你会不会觉得我是怪物？"`,
        options: [
          {
            text: '坚定地告诉她不是怪物',
            next: 'firm_reassurance',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      firm_reassurance: {
        title: '坚定的信任',
        text: `"当然不是怪物，${girlName}！"你坚定地说。

"这是超能力！是上天赐予你的礼物！"

"虽然你现在控制不了它，但我们可以一起练习，一起学习！"

${girlName}的眼睛里闪过希望的光芒："真...真的吗？我可以做到吗？"

"当然可以！"你说，"而且，我有种感觉，你的能力可能和更大的事情有关..."

"更大的事情？"她问。

"嗯，"你说，"我也说不清楚，但我感觉这个能力的出现不是偶然的..."`,
        options: [
          {
            text: '问她有没有做过奇怪的梦',
            next: 'ask_power_origin',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      run_away_safe: {
        title: '安全了',
        text: `你拉着${girlName}快步离开，那些男生没有追上来。

"谢谢你..."她小声说，"我...我已经习惯了..."

"习惯了？"你问。

她低下头："嗯...从初中开始就这样了。因为我穿的衣服和别人不一样...还有...还有家里..."

她没有说完，但你看到她眼眶又红了。`,
        options: [
          {
            text: '追问家里的事',
            next: 'ask_about_home',
            flag: 'knowsAboutAbuse'
          },
          {
            text: '安慰她，让她不要难过',
            next: 'comfort_her_deep'
          }
        ]
      },

      comfort_her_deep: {
        title: '温暖的陪伴',
        text: `"别难过了，都会好起来的。"你说。

${girlName}看着你，眼泪止不住地流："不会的...不会好起来的..."

"我已经这样过了三年了...从妈妈走的那天起..."

"我每天都很害怕，害怕去上学，害怕回家..."

"有时候我甚至想...想..."

她没有说完，但你明白她的意思。`,
        options: [
          {
            text: '告诉她你会一直陪着她',
            next: 'promise_forever',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      promise_forever: {
        title: '永恒的承诺',
        text: `"${girlName}，我会一直陪着你的。"你认真地说。

她抬起头，眼里满是泪水："真...真的吗？"

"当然是真的。"你说，"我们可以一起面对这一切。"

她扑进你怀里，大哭起来："谢谢你...谢谢你...我以为我会一直一个人..."

"你不会一个人的。"你抱着她，轻声说。

就在这时，你感觉到一股温暖的能量从她身上传递过来，让你感到无比安心。`,
        options: [
          {
            text: '问她关于能力的事',
            next: 'ask_power_from_hug',
            flag: 'discoveredPower',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      ask_power_from_hug: {
        title: '能力的分享',
        text: `${girlName}从你怀里抬起头，有些惊讶："你...你感觉到了？"

"嗯，一股温暖的能量。"你说。

她犹豫了一下，然后说："这...这就是那个能力..."

"当我...当我感到安心或者幸福的时候，它就会变成温暖的光芒..."

"但当我害怕或者生气的时候，它就会变得很有破坏性..."

"我控制不了它的变化..."`,
        options: [
          {
            text: '问她有没有做过关于能力的梦',
            next: 'ask_power_origin',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      promise_protect: {
        title: '保护的承诺',
        text: `"别害怕，${girlName}。"你说，"以后有我在，不会让他们欺负你了。"

她抬起头，眼睛里还含着泪水："真...真的吗？"

"当然是真的。"你给了她一个鼓励的微笑。

她的脸上第一次露出了一丝笑容，虽然很淡，但很美。

"谢谢你...我...我很久没有这么开心过了..."

就在这时，你注意到她的手又在发光...`,
        options: [
          {
            text: '指出来，问她这是什么',
            next: 'ask_about_power_gentle',
            flag: 'discoveredPower'
          }
        ]
      },

      ask_about_power_gentle: {
        title: '温柔的询问',
        text: `"${girlName}，你的手..."你轻声说。

她愣了一下，赶紧把手藏到身后："你...你看到了？"

"嗯。"你点点头，"那是什么？"

她沉默了很久，才小声说："我不知道...有时候我情绪激动的时候就会出现..."

"我...我是不是很奇怪？像个怪物？"她害怕地问。`,
        options: [
          {
            text: '告诉她一点都不奇怪，这是超能力',
            next: 'comfort_about_power',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      comfort_together: {
        title: '共同面对',
        text: `"别担心，${girlName}。"你说，"我们可以一起想办法。"

"我们可以先从控制你的能力开始，然后一起解决你家里的问题。"

"你不是一个人。"

她看着你，眼泪流了下来，但这次是希望的眼泪。

"谢谢你...我...我好久没有这么期待未来了..."

就在这时，地面又微微震动了一下...

${girlName}的脸色变得苍白："是...是那个能量..."

"什么能量？"你问。

"就是...就是我在梦里感觉到的那种能量..."

"它越来越强了..."`,
        options: [
          {
            text: '问她想怎么办',
            next: 'believe_her',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      offer_help_future: {
        title: '未来的希望',
        text: `"别担心，${girlName}。"你说，"我们一起想办法，一定能解决的。"

"真...真的吗？"她问，眼里满是期待。

"当然是真的。"你说，"我们可以先从你的能力开始，先学会控制它。"

"然后...然后我们可以一起想办法解决你家里的问题。"

"你不是一个人，${girlName}。"

她看着你，眼泪流了下来，但这次是希望的眼泪。

"谢谢你...我...我好久没有这么期待未来了..."

就在这时，地面又微微震动了一下...

${girlName}的脸色变得苍白："是...是那个能量..."`,
        options: [
          {
            text: '问她有没有感觉到什么异常',
            next: 'ask_earthquake_feeling',
            flag: 'discoveredPower',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      offer_help: {
        title: '伸出援手',
        text: `"虽然我不知道你发生了什么，但如果你需要帮助，我愿意帮你。"你说。

${girlName}惊讶地抬起头："真...真的吗？"

"当然。"你说，"对了，我还不知道你的名字呢。"

"我...我叫${girlName}。"她小声说。

"${girlName}，很好听的名字。"你微笑着说。

她的脸微微红了一下，这是你第一次看到她不是因为难过而有表情变化。

"谢谢你..."`,
        options: [
          {
            text: '问她愿不愿意和你一起走走',
            next: 'walk_together',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      walk_together: {
        title: '同行',
        text: `你们一起走着，${girlName}似乎放松了一些。

"你...你为什么不怕我？"她突然问。

"怕你？为什么要怕你？"你反问。

"因为...因为别人都觉得我很奇怪..."她小声说，"穿奇怪的衣服，性格又内向..."

"还有...还有..."她欲言又止。`,
        options: [
          {
            text: '鼓励她说下去',
            next: 'encourage_talk'
          },
          {
            text: '告诉她她一点都不奇怪',
            next: 'tell_not_strange',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      encourage_talk: {
        title: '鼓励表达',
        text: `"没关系，你想说什么都可以。"你说。

${girlName}犹豫了一下，然后说："我...我有个秘密..."

"什么秘密？"

她深吸一口气，然后伸出手，掌心发出微弱的蓝色光芒。

"这...这就是我害怕的原因..."她小声说，"我控制不了它..."

"有时候我情绪激动的时候，它就会出现..."

"我...我是不是很奇怪？像个怪物？"`,
        options: [
          {
            text: '告诉她一点都不奇怪，这是超能力',
            next: 'comfort_about_power',
            flag: 'discoveredPower',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      },

      tell_not_strange: {
        title: '消除疑虑',
        text: `"你一点都不奇怪，${girlName}。"你说。

"每个人都有自己喜欢的东西，穿Lolita只是你的爱好而已，这没有什么错。"

"那些嘲笑你的人才是奇怪的，他们不懂得尊重别人。"

${girlName}的眼泪流了下来："谢谢你...从来没有人对我说过这样的话..."

"还有...还有一件事..."她犹豫了一下。

"什么事？"

她伸出手，掌心发出微弱的蓝色光芒。`,
        options: [
          {
            text: '惊讶但表示理解',
            next: 'surprised_but_understanding',
            flag: 'discoveredPower',
            action: (f, game) => { f.bondedWithGirl = true; }
          }
        ]
      }
    };
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Game;
}

if (typeof window !== 'undefined') {
  window.Game = Game;
}
