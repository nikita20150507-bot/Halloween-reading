/* ====== мини утилиты без $ конфликтов ====== */
const qs = (s, r = document) => r.querySelector(s);
const qsa = (s, r = document) => [...r.querySelectorAll(s)];

const app = qs('#app');
const menuView = qs('#menuView');
const storyView = qs('#storyView');
const tasksView = qs('#tasksView');

const storyImg = qs('#storyImg');
const storyTitle = qs('#storyTitle');
const storyLevel = qs('#storyLevel');
const storyText = qs('#storyText');

const tasksImg = qs('#tasksImg');
const refText = qs('#refText');
const stageBadge = qs('#stageBadge');
const qArea = qs('#qArea');

const bwBtn = qs('#bwBtn');
const guideBtn = qs('#guideBtn');
const guideDlg = qs('#guideDlg');
qs('#guideOk').onclick = () => guideDlg.close();
qs('#homeBtn').onclick = () => showMenu();
qs('#backFromStory').onclick = () => showMenu();
qs('#backFromTasks').onclick = () => showStory(current);

/* ====== данные: 5 историй ====== */
const DATA = [
  {
    key:'a1',
    title:'A1 — Lily and the Friendly Ghost',
    level:'A1',
    image:'https://assets.codepen.io/15152117/23438421-7E8D-4E77-9BB3-2C67DEEDB8D3.png',
    text:
`It is Halloween night.
Lily is a little witch. She has orange hair, a purple hat, and a purple dress.
In her hands, she holds a yellow ball. It is bright and round.
Next to her, there is a ghost. The ghost has big eyes and a happy smile.
“Hello!” says Lily.
“Hello!” says the ghost.
They look at the orange pumpkins. The pumpkins have funny faces.
Lily and the ghost are happy together.`,
    tf:[
      {q:'Lily is a little witch.', a:true},
      {q:'The ghost is angry.', a:false},
      {q:'Lily has a red hat.', a:false},
      {q:'There are pumpkins with faces.', a:true},
    ],
    mc:[
      {q:'Who is Lily?', options:['A fairy','A ghost','A witch','A cat'], a:2},
      {q:'What color is Lily’s hair?', options:['Orange','Black','Green','Yellow'], a:0},
      {q:'What does Lily hold?', options:['A pumpkin','A ball','A hat','A cat'], a:1},
      {q:'How does the ghost look?', options:['Sad','Happy','Angry','Scary'], a:1},
    ],
    short:[
      {q:'What color is Lily’s hat?', a:'purple'},
      {q:'Who is next to Lily?', a:'a ghost'},
      {q:'What do the pumpkins have?', a:'faces'},
      {q:'How do Lily and the ghost feel?', a:'happy'},
    ],
    speak:[
      'What do you usually wear on Halloween?',
      'Do you like witches or ghosts more? Why?',
      'What colors do you like on Halloween?',
      'Who would you like to meet: a witch, a ghost, or a cat?'
    ]
  },
  {
    key:'a2',
    title:'A2 — Tom and Jack in the Graveyard',
    level:'A2',
    image:'https://assets.codepen.io/15152117/BC24A57E-78B7-4CEE-AF2B-47AAAB7D4270.png',
    text:
`It is Halloween night. The moon is full and white.
Tom is dressed as a vampire. His cape is black and red. Jack is a skeleton. His costume is black and white.
They walk into the graveyard. A black cat with yellow eyes sits on a stone.
Tom feels a little afraid. Jack says, “Don’t worry! It’s just a cat.”
They see pumpkins with lights inside. Tom and Jack laugh.
The graveyard is dark, but the boys are not scared anymore.`,
    tf:[
      {q:'Tom is a vampire.', a:true},
      {q:'Jack is a mummy.', a:false},
      {q:'A black cat is sitting on a stone.', a:true},
      {q:'The boys feel afraid at the end.', a:false},
    ],
    mc:[
      {q:'What is Tom’s costume?', options:['Skeleton','Vampire','Pirate','Ghost'], a:1},
      {q:'What does Jack say?', options:['“It’s just a cat.”','“It’s a scary ghost.”','“Let’s go home.”','“I want candy.”'], a:0},
      {q:'What color are the cat’s eyes?', options:['Green','Yellow','Red','White'], a:1},
      {q:'Where are the boys?', options:['At school','In the forest','In the graveyard','At home'], a:2},
    ],
    short:[
      {q:'What color is Tom’s cape?', a:'black and red'},
      {q:'Who is Jack?', a:'skeleton'},
      {q:'What sits on a stone?', a:'cat'},
      {q:'What do Tom and Jack see?', a:'pumpkins'},
    ],
    speak:[
      'Have you ever seen a graveyard?',
      'Do you like cats? Why or why not?',
      'Do you like scary places?',
      'What would you say if you saw a ghost?'
    ]
  },
  {
    key:'b1-tt',
    title:'B1 — Emma, Ben, and Max Go Trick‑or‑Treating',
    level:'B1',
    image:'https://assets.codepen.io/15152117/A8145B0A-978E-4B12-B0BE-C4E1117C98D3.png',
    text:
`The streets are busy on Halloween night. Houses glow with orange lights, and pumpkins smile from the porches.
Emma wears a big, round pumpkin costume. Her hat looks like a green stem. Ben is a pirate with an eye patch and tall black boots. Max is a mummy, wrapped in white bandages.
The three friends walk together, holding orange bags for candy.
“Trick or treat!” they shout at every door. Sometimes they get sweets, sometimes little toys.
Emma laughs when she finds a lollipop in her bag. “I love this one!” she says.
Ben shows a small toy spider. “Look! It’s perfect for Halloween.”
Max counts his chocolate bars. “I’m already rich!” he jokes.
Their bags grow heavy, but their feet don’t get tired. The night is dark, but the children feel safe and happy. Halloween is their favorite adventure of the year.`,
    tf:[
      {q:'Emma is wearing a ghost costume.', a:false},
      {q:'Ben is a pirate.', a:true},
      {q:'Max is a mummy in bandages.', a:true},
      {q:'The children are unhappy on Halloween night.', a:false},
      {q:'They only get candy, never toys.', a:false},
      {q:'Max makes a joke about chocolate.', a:true},
    ],
    mc:[
      {q:'What does Emma wear on her head?', options:['A pirate hat','A green stem hat','A crown','A scarf'], a:1},
      {q:'What does Ben show his friends?', options:['A toy spider','A chocolate bar','A pumpkin','A cat'], a:0},
      {q:'What do the children shout?', options:['“Give me candy!”','“Trick or treat!”','“Let’s run!”','“Happy New Year!”'], a:1},
      {q:'What color are the bags?', options:['Black','White','Orange','Yellow'], a:2},
      {q:'What does Max count?', options:['Toys','Chocolates','Pumpkins','Coins'], a:1},
      {q:'How do the children feel at the end?', options:['Scared','Happy','Tired','Angry'], a:1},
    ],
    short:[
      {q:'Who is dressed as a pumpkin?', a:'emma'},
      {q:'What does Ben wear on his face?', a:'eye patch'},
      {q:'What does Emma find?', a:'lollipop'},
      {q:'What does Max say about chocolate?', a:"i'm already rich"},
      {q:'What are houses decorated with?', a:'lights, pumpkins'},
      {q:'How many children go trick-or-treating?', a:'three'},
    ],
    speak:[
      'Have you ever gone trick-or-treating?',
      'What candy do you like most?',
      'If you could choose any costume, what would it be?',
      'Do you prefer sweets or toys?',
      'Would you like to go out on Halloween night? Why?',
      'What makes Halloween fun for kids?'
    ]
  },
  {
    key:'b1plus',
    title:'B1+ — The Secret in the Forest',
    level:'B1+',
    image:'https://assets.codepen.io/15152117/CE36B242-6A2D-4A0C-944B-CAE965CEB9C4.png',
    text:
`The forest was cold and dark on Halloween night. The trees stood tall like black shadows.
Sophie held her pumpkin lantern tight. She was dressed as an explorer. Beside her, her friend Leo wore a red cape and carried a flashlight. He called himself “Super-Leo.”
They walked carefully along the narrow path. “Do you hear that?” Sophie whispered. The wind moved the leaves. Bats flew across the sky. An owl cried somewhere far away.
Suddenly, the flashlight showed a small figure. A green zombie stepped out of the fog. Its eyes glowed yellow-green. Sophie gasped and held Leo’s arm.
But then, the zombie smiled. “Hello,” it said softly. “I don’t want to scare you. I just want to play.”
Leo lowered the flashlight. “Do you… want some candy?” he asked.
The zombie’s face lit up. Sophie gave it a chocolate bar. The three laughed, and the forest didn’t feel so scary anymore.
Halloween, they learned, was not only about fear. Sometimes it was about new friends in strange places.`,
    tf:[
      {q:'Sophie is dressed as a fairy.', a:false},
      {q:'Leo calls himself “Super-Leo.”', a:true},
      {q:'The zombie has blue eyes.', a:false},
      {q:'The owl makes a sound far away.', a:true},
      {q:'Sophie runs away from the zombie.', a:false},
      {q:'The children and the zombie laugh together.', a:true},
    ],
    mc:[
      {q:'What is Sophie holding?', options:['A pumpkin lantern','A toy','A basket','A cape'], a:0},
      {q:'What color is Leo’s cape?', options:['Red','Black','Blue','Green'], a:0},
      {q:'What sound do the children hear?', options:['A cat','An owl','A ghost','Music'], a:1},
      {q:'What does the zombie want?', options:['To play','To fight','To sleep','To scare them'], a:0},
      {q:'What does Sophie give the zombie?', options:['A toy','Candy bar','Flashlight','Pumpkin'], a:1},
      {q:'How do the children feel at the end?', options:['More scared','Less scared','Tired','Angry'], a:1},
    ],
    short:[
      {q:'What is Sophie’s costume?', a:'explorer'},
      {q:'Who is Sophie’s friend?', a:'leo'},
      {q:'What flies across the sky?', a:'bats'},
      {q:'What color are the zombie’s eyes?', a:'yellow-green'},
      {q:'What does Leo ask?', a:'want some candy'},
      {q:'What do they learn about Halloween?', a:'not only fear'},
    ],
    speak:[
      'Would you go into a dark forest at night? Why?',
      'How would you feel if you saw a zombie?',
      'What scary sounds do you know?',
      'Do you think Halloween is about fear or fun?',
      'If you met a monster, what would you do?',
      'What is more scary: a forest or a graveyard?'
    ]
  },
  {
    key:'b2',
    title:'B2 — A Halloween Party to Remember',
    level:'B2',
    image:'https://assets.codepen.io/15152117/A475FF5E-B0BC-4457-8D46-506625FB990E.png',
    text:
`After hours of trick-or-treating, Mia, Oliver, and Jake hurried to Oliver’s house at the end of the street. Inside, the room glowed with warm orange lights. Black-and-orange flags hung on the walls, a giant cobweb filled the corner, and a tall skeleton decoration stood silently near the window.
The three friends sat around the table. Mia was dressed as a fairy with green wings. Oliver wore a black cat costume with tall ears. Jake was a pirate with a red bandana and an eye patch. On the table were ghost-shaped cookies, candy corn, and sweet pumpkin cupcakes.
At first, they laughed and ate. But then the lights flickered. The candles inside the pumpkins trembled, as if someone had blown on them.
“Did you see that?” Mia whispered.
Oliver shook his head. Jake grinned. “Maybe the ghosts want some cupcakes!” he joked.
Suddenly, a sound came from the window: tap, tap, tap. The children froze. They turned, but outside was only darkness. Still, the sound continued.
Oliver took a deep breath. “We should check,” he said. With the flashlight in hand, they opened the door. On the step sat a tiny white kitten with black spots, meowing softly.
The friends burst out laughing. They brought the kitten inside, wrapped it in a blanket, and shared their cupcakes with it.
Later that night, Mia wrote in her notebook: “Tonight we found the best Halloween surprise. Not ghosts. Not monsters. But a new friend.”`,
    tf:[
      {q:'Mia is dressed as a fairy.', a:true},
      {q:'Oliver is dressed as a skeleton.', a:false},
      {q:'Jake makes a joke about ghosts.', a:true},
      {q:'The candles in the pumpkins move.', a:true},
      {q:'The sound comes from the door.', a:false},
      {q:'The children find a puppy outside.', a:false},
    ],
    mc:[
      {q:'What costume does Oliver wear?', options:['Cat','Pirate','Skeleton','Ghost'], a:0},
      {q:'What food is on the table?', options:['Ice cream','Ghost cookies','Pizza','Bread'], a:1},
      {q:'What happens to the lights?', options:['They turn off','They flicker','They break','They change color'], a:1},
      {q:'What sound do the children hear?', options:['Meowing','Knocking','Singing','Laughing'], a:1},
      {q:'What animal do they find?', options:['A kitten','A puppy','A bat','A bird'], a:0},
      {q:'What does Mia write at the end?', options:['They met a ghost','They found a new friend','They were scared','They lost their candy'], a:1},
    ],
    short:[
      {q:'Who is the pirate?', a:'jake'},
      {q:'What color are Mia’s wings?', a:'green'},
      {q:'Where do they hear the sound?', a:'window'},
      {q:'What do the children bring inside?', a:'kitten'},
      {q:'What do they share with the kitten?', a:'cupcakes'},
      {q:'What does Mia write?', a:'new friend'},
    ],
    speak:[
      'Do you like scary stories or funny stories more? Why?',
      'What is the best Halloween party you can imagine?',
      'What would you do if you heard a strange sound at night?',
      'Would you keep the kitten if you found it? Why?',
      'How do you usually remember special nights with your friends?'
    ]
  }
];

/* ====== рендер меню ====== */
function showMenu(){
  hideAll();
  menuView.innerHTML = `
    <h1 class="pageTitle">Choose a story</h1>
    <div class="gridMenu">
      ${DATA.map(st=>`
        <button class="cardBtn" data-key="${st.key}">
          <img src="${st.image}" alt="">
          <div class="cardTitle">${st.title}</div>
          <div class="badge">Level: ${st.level}</div>
        </button>
      `).join('')}
    </div>
  `;
  menuView.classList.remove('hidden');
  qsa('.cardBtn', menuView).forEach(b=>{
    b.onclick = () => {
      const st = DATA.find(x=>x.key===b.dataset.key);
      current = st;
      showStory(st);
      // открыть гайд по требованию: по кнопке (а не авто)
    };
  });
}
let current=null;
showMenu();

/* ====== экран истории ====== */
qs('#toTasksBtn').onclick = ()=> showTasks(current);

function showStory(st){
  hideAll();
  storyImg.src = st.image;
  storyTitle.textContent = st.title;
  storyLevel.textContent = `Level: ${st.level}`;
  storyText.textContent = st.text;
  storyView.classList.remove('hidden');
}

/* ====== экран заданий (по одному вопросу) + ДУБЛЬ ТЕКСТА ====== */
let stage = 'tf';     // 'tf' | 'mc' | 'short' | 'speak'
let idx = 0;

function showTasks(st){
  hideAll();
  // левая колонка
  tasksImg.src = st.image;
  refText.textContent = st.text; // ДУБЛИРУЕМ ТЕКСТ СКРОЛЛОМ
  // стадия
  stage='tf'; idx=0;
  tasksView.classList.remove('hidden');
  renderQuestion();
}

function normalize(s){
  return String(s).trim().toLowerCase().replaceAll(/[“”"'.!,?]/g,'');
}

function renderQuestion(){
  // обновляем бейдж
  const badgeMap = { tf:'True / False', mc:'Multiple Choice', short:'Short Answer', speak:'Speaking Questions' };
  stageBadge.textContent = badgeMap[stage];
  qArea.innerHTML = '';

  const st = current;
  if(stage==='tf'){
    const item = st.tf[idx];
    qArea.innerHTML = `
      <div class="qCard">
        <div class="qTitle">${item.q}</div>
        <div class="optList">
          <button class="opt" data-v="true">True</button>
          <button class="opt" data-v="false">False</button>
        </div>
      </div>`;
    qsa('.opt', qArea).forEach(b=>{
      b.onclick = ()=>{
        const val = (b.dataset.v==='true');
        if(val===item.a){ b.classList.add('good'); nextStep(); }
        else { b.classList.add('bad'); }
      };
    });
  }
  else if(stage==='mc'){
    const item = st.mc[idx];
    qArea.innerHTML = `
      <div class="qCard">
        <div class="qTitle">${item.q}</div>
        <div class="optList">
          ${item.options.map((t,i)=>`<button class="opt" data-i="${i}">${t}</button>`).join('')}
        </div>
      </div>`;
    qsa('.opt', qArea).forEach(b=>{
      b.onclick = ()=>{
        const i = +b.dataset.i;
        if(i===item.a){ b.classList.add('good'); nextStep(); }
        else { b.classList.add('bad'); }
      };
    });
  }
  else if(stage==='short'){
    const item = st.short[idx];
    qArea.innerHTML = `
      <div class="qCard">
        <div class="qTitle">${item.q}</div>
        <div class="shortRow">
          <input id="ans" placeholder="type your answer..." autocomplete="off" />
          <div class="rowBtns">
            <button class="pill" id="checkBtn">Check</button>
          </div>
        </div>
      </div>`;
    qs('#checkBtn').onclick = ()=>{
      const ok = normalize(qs('#ans').value) === normalize(item.a);
      qs('#ans').style.borderColor = ok ? 'var(--good)' : 'var(--bad)';
      if(ok) nextStep();
    };
  }
  else { // speak
    const list = st.speak.map((s,i)=> `<li>${i+1}. ${s}</li>`).join('');
    qArea.innerHTML = `
      <div class="qCard">
        <div class="qTitle">Answer these questions</div>
        <ol>${list}</ol>
      </div>`;
    // в конце скрываем кнопку Skip (не нужна)
  }
  // Skip видим только до speaking
  qs('#skipBtn').style.visibility = (stage==='speak') ? 'hidden' : 'visible';
}

qs('#skipBtn').onclick = ()=> nextStep();

function nextStep(){
  const st = current;
  if(stage==='tf'){
    if(++idx < st.tf.length){ renderQuestion(); }
    else { stage='mc'; idx=0; renderQuestion(); }
  } else if(stage==='mc'){
    if(++idx < st.mc.length){ renderQuestion(); }
    else { stage='short'; idx=0; renderQuestion(); }
  } else if(stage==='short'){
    if(++idx < st.short.length){ renderQuestion(); }
    else { stage='speak'; renderQuestion(); }
  }
}

/* ====== общие ====== */
function hideAll(){ [menuView, storyView, tasksView].forEach(v=>v.classList.add('hidden')); }

bwBtn.onclick = ()=>{
  document.body.classList.toggle('bw');
};

guideBtn.onclick = ()=> guideDlg.showModal();