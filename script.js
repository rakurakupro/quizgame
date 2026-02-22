let gameState = {
  currentScreen: 'menu',
  selectedCategory: null,
  selectedDifficulty: null,
  currentQuestion: 0,
  score: 0,
  combo: 0,
  maxCombo: 0,
  timeLeft: 0,
  isAnswered: false,
  timerInterval: null
};

// Categories Data
const categories = {
  history: {
    name: '歴史',
    icon: '📜',
    color: '#8B4513',
    questions: {
      easy: [
        { question: "江戸幕府を開いたのは誰?", options: ["徳川家康", "織田信長", "豊臣秀吉", "徳川家光"], correct: 0 },
        { question: "第二次世界大戦が終わった年は?", options: ["1943年", "1944年", "1945年", "1946年"], correct: 2 },
        { question: "明治維新が起こった年は?", options: ["1858年", "1868年", "1878年", "1888年"], correct: 1 },
        { question: "鎌倉幕府を開いたのは?", options: ["源頼朝", "平清盛", "北条時宗", "足利尊氏"], correct: 0 },
        { question: "ペリーが来航したのはどこ?", options: ["横浜", "長崎", "浦賀", "神戸"], correct: 2 }
      ],
      medium: [
        { question: "応仁の乱が始まった年は?", options: ["1467年", "1477年", "1487年", "1497年"], correct: 0 },
        { question: "大化の改新が起こった年は?", options: ["645年", "655年", "665年", "675年"], correct: 0 },
        { question: "関ヶ原の戦いが起こった年は?", options: ["1590年", "1600年", "1610年", "1620年"], correct: 1 },
        { question: "日米和親条約が結ばれた年は?", options: ["1852年", "1854年", "1856年", "1858年"], correct: 1 },
        { question: "大政奉還が行われた年は?", options: ["1865年", "1866年", "1867年", "1868年"], correct: 2 }
      ],
      hard: [
        { question: "壬申の乱で勝利したのは?", options: ["大友皇子", "大海人皇子", "中大兄皇子", "聖武天皇"], correct: 1 },
        { question: "平安京に遷都した天皇は?", options: ["桓武天皇", "嵯峨天皇", "聖武天皇", "天武天皇"], correct: 0 },
        { question: "承久の乱が起こった年は?", options: ["1219年", "1221年", "1223年", "1225年"], correct: 1 },
        { question: "刀狩令が出された年は?", options: ["1585年", "1587年", "1589年", "1591年"], correct: 1 },
        { question: "生麦事件が起こった年は?", options: ["1860年", "1862年", "1864年", "1866年"], correct: 1 }
      ]
    }
  },
  science: {
    name: '科学',
    icon: '🔬',
    color: '#4169E1',
    questions: {
      easy: [
        { question: "水の化学式は?", options: ["H2O", "CO2", "O2", "H2O2"], correct: 0 },
        { question: "地球の衛星は?", options: ["火星", "月", "太陽", "金星"], correct: 1 },
        { question: "植物が光合成で作るのは?", options: ["二酸化炭素", "酸素", "窒素", "水素"], correct: 1 },
        { question: "人間の正常体温は約?", options: ["35度", "36度", "37度", "38度"], correct: 1 },
        { question: "音が伝わらないのは?", options: ["空気中", "水中", "真空中", "木の中"], correct: 2 }
      ],
      medium: [
        { question: "電子を発見した科学者は?", options: ["アインシュタイン", "トムソン", "ニュートン", "ボーア"], correct: 1 },
        { question: "DNAの二重らせん構造を発見したのは?", options: ["ワトソンとクリック", "メンデル", "ダーウィン", "パスツール"], correct: 0 },
        { question: "周期表を作成したのは?", options: ["ドルトン", "メンデレーエフ", "ラボアジエ", "ボイル"], correct: 1 },
        { question: "相対性理論を提唱したのは?", options: ["ニュートン", "ガリレオ", "アインシュタイン", "ホーキング"], correct: 2 },
        { question: "ペニシリンを発見したのは?", options: ["フレミング", "パスツール", "コッホ", "ジェンナー"], correct: 0 }
      ],
      hard: [
        { question: "プランク定数の値に最も近いのは?", options: ["6.626×10^-34 J·s", "6.626×10^-31 J·s", "6.626×10^-28 J·s", "6.626×10^-25 J·s"], correct: 0 },
        { question: "クォークの種類は何種類?", options: ["4種類", "6種類", "8種類", "10種類"], correct: 1 },
        { question: "ヒッグス粒子が発見された年は?", options: ["2010年", "2012年", "2014年", "2016年"], correct: 1 },
        { question: "シュレーディンガー方程式が発表された年は?", options: ["1924年", "1926年", "1928年", "1930年"], correct: 1 },
        { question: "超伝導現象が初めて発見された温度は?", options: ["4.2K", "77K", "273K", "373K"], correct: 0 }
      ]
    }
  },
  sports: {
    name: 'スポーツ',
    icon: '⚽',
    color: '#FF4500',
    questions: {
      easy: [
        { question: "サッカーは何人制?", options: ["9人", "10人", "11人", "12人"], correct: 2 },
        { question: "野球のストライクゾーンは?", options: ["2個", "3個", "4個", "5個"], correct: 1 },
        { question: "オリンピックは何年に一度?", options: ["2年", "3年", "4年", "5年"], correct: 2 },
        { question: "バスケットボールは何人制?", options: ["4人", "5人", "6人", "7人"], correct: 1 },
        { question: "テニスのグランドスラム大会の数は?", options: ["3大会", "4大会", "5大会", "6大会"], correct: 1 }
      ],
      medium: [
        { question: "初めて夏季オリンピックが開催された都市は?", options: ["パリ", "アテネ", "ロンドン", "ローマ"], correct: 1 },
        { question: "サッカーW杯で最多優勝国は?", options: ["ドイツ", "イタリア", "ブラジル", "アルゼンチン"], correct: 2 },
        { question: "ボクシングのヘビー級の体重制限は?", options: ["制限なし", "90kg以上", "100kg以上", "110kg以上"], correct: 0 },
        { question: "マラソンの距離は?", options: ["40.195km", "41.195km", "42.195km", "43.195km"], correct: 2 },
        { question: "NBA史上最多得点記録保持者は?", options: ["マイケル・ジョーダン", "コービー・ブライアント", "カリーム・アブドゥル=ジャバー", "レブロン・ジェームズ"], correct: 3 }
      ],
      hard: [
        { question: "初めて背面跳びで走り高跳び世界記録を出した選手は?", options: ["フォスベリー", "ブルメル", "ソトマイヨル", "バルシム"], correct: 0 },
        { question: "100m走で初めて10秒の壁を破った選手は?", options: ["カール・ルイス", "ジム・ハインズ", "ウサイン・ボルト", "ベン・ジョンソン"], correct: 1 },
        { question: "テニスで年間グランドスラムを達成した男子選手は何人?", options: ["2人", "3人", "4人", "5人"], correct: 0 },
        { question: "F1で最多優勝記録を持つドライバーは?", options: ["アイルトン・セナ", "ミハエル・シューマッハ", "ルイス・ハミルトン", "アラン・プロスト"], correct: 2 },
        { question: "ゴルフでマスターズが開催されるコースは?", options: ["ペブルビーチ", "セントアンドリュース", "オーガスタナショナル", "ウィングドフット"], correct: 2 }
      ]
    }
  },
  geography: {
    name: '地理',
    icon: '🌍',
    color: '#2E8B57',
    questions: {
      easy: [
        { question: "世界で最も人口が多い国は?", options: ["インド", "中国", "アメリカ", "インドネシア"], correct: 0 },
        { question: "日本の首都は?", options: ["大阪", "京都", "東京", "横浜"], correct: 2 },
        { question: "世界で最も大きい大陸は?", options: ["アフリカ", "ユーラシア", "北アメリカ", "南アメリカ"], correct: 1 },
        { question: "富士山の高さは約?", options: ["3376m", "3576m", "3776m", "3976m"], correct: 2 },
        { question: "世界で最も長い川は?", options: ["アマゾン川", "ナイル川", "長江", "ミシシッピ川"], correct: 1 }
      ],
      medium: [
        { question: "世界で最も面積が大きい国は?", options: ["カナダ", "中国", "アメリカ", "ロシア"], correct: 3 },
        { question: "赤道が通る国の数は?", options: ["11カ国", "13カ国", "15カ国", "17カ国"], correct: 1 },
        { question: "死海の標高は?", options: ["海抜-430m", "海抜-330m", "海抜-230m", "海抜-130m"], correct: 0 },
        { question: "世界で最も深い海溝は?", options: ["日本海溝", "マリアナ海溝", "トンガ海溝", "ケルマデック海溝"], correct: 1 },
        { question: "サハラ砂漠の面積は約?", options: ["700万km²", "800万km²", "900万km²", "1000万km²"], correct: 2 }
      ],
      hard: [
        { question: "世界で最も標高が高い首都は?", options: ["ラパス", "キト", "ボゴタ", "アディスアベバ"], correct: 0 },
        { question: "パナマ運河が開通した年は?", options: ["1904年", "1914年", "1924年", "1934年"], correct: 1 },
        { question: "世界で最も小さい国の面積は?", options: ["0.44km²", "0.54km²", "0.64km²", "0.74km²"], correct: 0 },
        { question: "世界で最も深い湖の深さは?", options: ["1442m", "1542m", "1642m", "1742m"], correct: 2 },
        { question: "グリーンランドの面積は約?", options: ["166万km²", "196万km²", "216万km²", "246万km²"], correct: 2 }
      ]
    }
  },
  entertainment: {
    name: 'エンタメ',
    icon: '🎬',
    color: '#FF1493',
    questions: {
      easy: [
        { question: "となりのトトロの主人公の名前は?", options: ["サツキとメイ", "ナウシカ", "チヒロ", "キキ"], correct: 0 },
        { question: "ONE PIECEの主人公は?", options: ["ナルト", "悟空", "ルフィ", "一護"], correct: 2 },
        { question: "ハリー・ポッターの作者は?", options: ["J.R.R.トールキン", "J.K.ローリング", "C.S.ルイス", "ロアルド・ダール"], correct: 1 },
        { question: "アカデミー賞の最高賞は?", options: ["ゴールデングローブ賞", "カンヌ金棕櫚賞", "作品賞", "監督賞"], correct: 2 },
        { question: "ドラえもんの誕生日は?", options: ["9月3日", "9月13日", "9月23日", "9月30日"], correct: 0 }
      ],
      medium: [
        { question: "アカデミー賞で最多受賞作品は?", options: ["タイタニック", "ベン・ハー", "ロード・オブ・ザ・リング", "すべて11個"], correct: 3 },
        { question: "宮崎駿監督がアカデミー賞を受賞した作品は?", options: ["もののけ姫", "千と千尋の神隠し", "ハウルの動く城", "風立ちぬ"], correct: 1 },
        { question: "ビートルズの出身地は?", options: ["ロンドン", "リバプール", "マンチェスター", "バーミンガム"], correct: 1 },
        { question: "モーツァルトが作曲した交響曲の数は?", options: ["31曲", "41曲", "51曲", "61曲"], correct: 1 },
        { question: "バック・トゥ・ザ・フューチャーのタイムマシンの車種は?", options: ["デロリアン", "ポルシェ", "フェラーリ", "ランボルギーニ"], correct: 0 }
      ],
      hard: [
        { question: "初めてカラー映画でアカデミー作品賞を受賞した作品は?", options: ["オズの魔法使", "風と共に去りぬ", "白雪姫", "ファンタジア"], correct: 1 },
        { question: "ベートーヴェンの交響曲第3番の副題は?", options: ["運命", "田園", "英雄", "合唱"], correct: 2 },
        { question: "日本で初めて公開されたトーキー映画は?", options: ["マダムと女房", "大人の見る繪本", "浪人街", "生さぬ仲"], correct: 0 },
        { question: "ピカソの本名の長さは?", options: ["23文字", "33文字", "43文字", "53文字以上"], correct: 3 },
        { question: "カンヌ映画祭が始まった年は?", options: ["1939年", "1946年", "1953年", "1960年"], correct: 1 }
      ]
    }
  }
};

const difficulties = {
  easy: { name: '簡単', icon: '🌱', time: 20, color: '#4CAF50' },
  medium: { name: '普通', icon: '🔥', time: 15, color: '#FF9800' },
  hard: { name: '難しい', icon: '💀', time: 10, color: '#F44336' }
};

// Initialize
function init() {
  renderCategories();
  setupEventListeners();
}

// Setup Event Listeners
function setupEventListeners() {
  // Difficulty screen back button
  document.getElementById('backBtn1').addEventListener('click', backToMenu);
  
  // Result screen buttons
  document.getElementById('menuBtn').addEventListener('click', backToMenu);
  document.getElementById('retryBtn').addEventListener('click', retryQuiz);
}

// Render Categories
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = '';
  
  Object.entries(categories).forEach(([key, cat]) => {
    const card = document.createElement('div');
    card.className = 'category-card';
    card.style.setProperty('--category-color', cat.color);
    card.innerHTML = `
      <div class="category-icon">${cat.icon}</div>
      <div class="category-name">${cat.name}</div>
    `;
    card.addEventListener('click', () => selectCategory(key));
    grid.appendChild(card);
  });
}

// Select Category
function selectCategory(categoryKey) {
  gameState.selectedCategory = categoryKey;
  showScreen('difficulty');
  renderDifficultyScreen();
}

// Render Difficulty Screen
function renderDifficultyScreen() {
  const cat = categories[gameState.selectedCategory];
  const title = document.getElementById('difficultyTitle');
  title.innerHTML = `${cat.icon} ${cat.name}`;
  title.style.color = cat.color;
  
  const grid = document.getElementById('difficultyGrid');
  grid.innerHTML = '';
  
  Object.entries(difficulties).forEach(([key, diff]) => {
    const card = document.createElement('div');
    card.className = 'difficulty-card';
    card.style.setProperty('--difficulty-color', diff.color);
    card.innerHTML = `
      <div class="difficulty-icon">${diff.icon}</div>
      <div class="difficulty-name">${diff.name}</div>
      <div class="difficulty-time">制限時間: ${diff.time}秒</div>
    `;
    card.addEventListener('click', () => selectDifficulty(key));
    grid.appendChild(card);
  });
}

// Select Difficulty
function selectDifficulty(difficultyKey) {
  gameState.selectedDifficulty = difficultyKey;
  startGame();
}

// Start Game
function startGame() {
  gameState.currentQuestion = 0;
  gameState.score = 0;
  gameState.combo = 0;
  gameState.maxCombo = 0;
  gameState.isAnswered = false;
  gameState.timeLeft = difficulties[gameState.selectedDifficulty].time;
  
  showScreen('playing');
  renderQuestion();
  startTimer();
}

// Start Timer
function startTimer() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }
  
  gameState.timerInterval = setInterval(() => {
    if (!gameState.isAnswered && gameState.timeLeft > 0) {
      gameState.timeLeft--;
      updateStatsBar();
      
      if (gameState.timeLeft === 0) {
        handleTimeOut();
      }
    }
  }, 1000);
}

// Handle Time Out
function handleTimeOut() {
  gameState.isAnswered = true;
  gameState.combo = 0;
  clearInterval(gameState.timerInterval);
  
  const buttons = document.querySelectorAll('.option-button');
  buttons.forEach(btn => btn.disabled = true);
  
  setTimeout(() => nextQuestion(), 2000);
}

// Render Question
function renderQuestion() {
  const cat = categories[gameState.selectedCategory];
  const diff = difficulties[gameState.selectedDifficulty];
  const questions = cat.questions[gameState.selectedDifficulty];
  const q = questions[gameState.currentQuestion];
  
  // Header
  const header = document.getElementById('header');
  header.innerHTML = `
    <div class="badge" style="background: ${cat.color}; color: white;">
      ${cat.icon} ${cat.name}
    </div>
    <div class="badge" style="background: ${diff.color}; color: white;">
      ${diff.icon} ${diff.name}
    </div>
  `;
  
  // Stats Bar
  updateStatsBar();
  
  // Combo
  updateCombo();
  
  // Question
  document.getElementById('questionBox').textContent = q.question;
  
  // Options
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = '';
  
  q.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'option-button';
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener('click', () => handleAnswer(index));
    optionsContainer.appendChild(button);
  });
  
  // Clear next button
  document.getElementById('nextButtonContainer').innerHTML = '';
}

// Update Stats Bar
function updateStatsBar() {
  const questions = categories[gameState.selectedCategory].questions[gameState.selectedDifficulty];
  const timeLimit = difficulties[gameState.selectedDifficulty].time;
  
  let timeColor = '#4CAF50';
  if (gameState.timeLeft <= timeLimit * 0.3) timeColor = '#F44336';
  else if (gameState.timeLeft <= timeLimit * 0.6) timeColor = '#FF9800';
  
  const statsBar = document.getElementById('statsBar');
  statsBar.innerHTML = `
    <div class="stat-card" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
      <div class="stat-label">問題</div>
      <div class="stat-value">${gameState.currentQuestion + 1}/${questions.length}</div>
    </div>
    <div class="stat-card" style="background: #FFD700; color: #333;">
      <div class="stat-label">スコア</div>
      <div class="stat-value">🏆 ${gameState.score}</div>
    </div>
    <div class="stat-card ${gameState.timeLeft <= 5 ? 'timer-warning' : ''}" style="background: ${timeColor}; color: white;">
      <div class="stat-label">残り時間</div>
      <div class="stat-value">⏰ ${gameState.timeLeft}秒</div>
    </div>
  `;
}

// Update Combo
function updateCombo() {
  const comboContainer = document.getElementById('comboContainer');
  if (gameState.combo > 0) {
    comboContainer.innerHTML = `
      <div class="combo-badge">
        🔥 コンボ ${gameState.combo}連続正解!
      </div>
    `;
  } else {
    comboContainer.innerHTML = '';
  }
}

// Handle Answer
function handleAnswer(index) {
  if (gameState.isAnswered) return;
  
  gameState.isAnswered = true;
  clearInterval(gameState.timerInterval);
  
  const questions = categories[gameState.selectedCategory].questions[gameState.selectedDifficulty];
  const correct = questions[gameState.currentQuestion].correct;
  const buttons = document.querySelectorAll('.option-button');
  
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) {
      btn.classList.add('correct');
    } else if (i === index) {
      btn.classList.add('wrong');
    } else {
      btn.classList.add('faded');
    }
  });
  
  if (index === correct) {
    const timeBonus = Math.floor(gameState.timeLeft / 2);
    const comboBonus = gameState.combo * 10;
    gameState.score += 100 + timeBonus + comboBonus;
    gameState.combo++;
    gameState.maxCombo = Math.max(gameState.maxCombo, gameState.combo);
    updateCombo();
  } else {
    gameState.combo = 0;
    updateCombo();
  }
  
  updateStatsBar();
  
  // Show next button
  const nextContainer = document.getElementById('nextButtonContainer');
  const questions_length = questions.length;
  const nextButton = document.createElement('button');
  nextButton.className = 'next-btn';
  nextButton.innerHTML = `
    ${gameState.currentQuestion + 1 < questions_length ? '次の問題' : '結果を見る'} →
  `;
  nextButton.addEventListener('click', nextQuestion);
  nextContainer.innerHTML = '';
  nextContainer.appendChild(nextButton);
}

// Next Question
function nextQuestion() {
  const questions = categories[gameState.selectedCategory].questions[gameState.selectedDifficulty];
  
  if (gameState.currentQuestion + 1 < questions.length) {
    gameState.currentQuestion++;
    gameState.isAnswered = false;
    gameState.timeLeft = difficulties[gameState.selectedDifficulty].time;
    renderQuestion();
    startTimer();
  } else {
    showResult();
  }
}

// Show Result
function showResult() {
  clearInterval(gameState.timerInterval);
  showScreen('result');
  
  const questions = categories[gameState.selectedCategory].questions[gameState.selectedDifficulty];
  const percentage = (gameState.score / (questions.length * 100)) * 100;
  
  let resultMsg, resultColor, resultEmoji;
  if (percentage >= 90) {
    resultMsg = '完璧です!神レベル!🏆';
    resultColor = '#FFD700';
    resultEmoji = '🏆';
  } else if (percentage >= 75) {
    resultMsg = '素晴らしい!エキスパート!⭐';
    resultColor = '#FF6B9D';
    resultEmoji = '⭐';
  } else if (percentage >= 60) {
    resultMsg = 'よくできました!👏';
    resultColor = '#4ECDC4';
    resultEmoji = '👏';
  } else if (percentage >= 40) {
    resultMsg = 'もう少し!💪';
    resultColor = '#95E1D3';
    resultEmoji = '💪';
  } else {
    resultMsg = '頑張りましょう!🌟';
    resultColor = '#C7CEEA';
    resultEmoji = '🌟';
  }
  
  document.getElementById('resultIcon').textContent = resultEmoji;
  document.getElementById('resultTitle').textContent = resultMsg;
  document.getElementById('resultTitle').style.color = resultColor;
  document.getElementById('resultScore').textContent = `${gameState.score}点`;
  
  const cat = categories[gameState.selectedCategory];
  const diff = difficulties[gameState.selectedDifficulty];
  
  let detailsHTML = `
    <div class="result-detail">
      <div class="result-detail-label">カテゴリー</div>
      <div class="result-detail-value">${cat.icon} ${cat.name}</div>
    </div>
    <div class="result-detail">
      <div class="result-detail-label">難易度</div>
      <div class="result-detail-value">${diff.icon} ${diff.name}</div>
    </div>
  `;
  
  if (gameState.maxCombo > 0) {
    detailsHTML += `
      <div class="result-detail" style="grid-column: 1 / -1;">
        <div class="result-detail-label">最大コンボ</div>
        <div class="result-detail-value">🔥 ${gameState.maxCombo}連続</div>
      </div>
    `;
  }
  
  document.getElementById('resultDetails').innerHTML = detailsHTML;
}

// Back to Menu
function backToMenu() {
  clearInterval(gameState.timerInterval);
  gameState.selectedCategory = null;
  gameState.selectedDifficulty = null;
  showScreen('menu');
}

// Retry Quiz
function retryQuiz() {
  startGame();
}

// Show Screen
function showScreen(screenName) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  
  const screens = {
    'menu': 'menuScreen',
    'difficulty': 'difficultyScreen',
    'playing': 'playingScreen',
    'result': 'resultScreen'
  };
  
  document.getElementById(screens[screenName]).classList.add('active');
  gameState.currentScreen = screenName;
}

// Start app
init();