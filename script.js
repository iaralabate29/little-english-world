const $=id=>document.getElementById(id);
let currentAudio = null;

function speech(text) {

  const numbers = {
    '0': 'zero',
    '1': 'one',
    '2': 'two',
    '3': 'three',
    '4': 'four',
    '5': 'five'
  };

  const filename = text
    .toLowerCase()
    .trim()
    .replace(/\b[0-5]\b/g, n => numbers[n])
    .replace(/\bone little ducks\b/g, 'one little duck')
    .replace(/[^a-z\s]/g, '')
    .trim()
    .replace(/\s+/g, '-');

  if (currentAudio) {
    currentAudio.pause();
  }

  currentAudio = new Audio(`audio/${filename}.mp3`);

  currentAudio.play().catch(error => {
    console.error('Audio error:', filename, error);
  });
}
const bear = [
  ['brown bear', 'images/brown-bear.jpg'],
  ['red bird', 'images/red-bird.jpg'],
  ['yellow duck', 'images/yellow-duck.jpg'],
  ['blue horse', 'images/blue-horse.jpg'],
  ['green frog', 'images/green-frog.jpg'],
  ['purple cat', 'images/purple-cat.jpg'],
  ['white dog', 'images/white-dog.jpg'],
  ['black sheep', 'images/black-sheep.jpg'],
  ['goldfish', 'images/goldfish.jpg']
];
const vocabulary = [
  'apple', 'banana', 'tomato', 'potato',
  'car', 'train', 'plane', 'boat',
  'guitar', 'drums', 'piano', 'maracas',
  'robot', 'ball', 'doll', 'cow', 'pig'
];

const mixed = vocabulary.map(word => [
  word,
  `images/${word}.png`
]);
// CSS colours help distinguish the story animals even when emoji colours vary by device.
const colours=['#8d6144','#ef6e6e','#ffe17a','#8ec9f3','#a9d88e','#c7a0e8','#f5f5f5','#555','#ffc469'];
function shuffle(a){return [...a].sort(()=>0.5-Math.random())}
function button(text,fn,cls='primary'){const b=document.createElement('button');b.textContent=text;b.className=cls;b.onclick=fn;return b}
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function startQuiz(pool) {
  let rounds = shuffle(pool).slice(0, 5),
      i = 0;

  const c = $('activity-content');

  function render() {
    c.replaceChildren();
    c.append(node('div', '★'.repeat(i) + '☆'.repeat(5 - i), 'stars'));

    if (i === 5) {
      c.append(
        node('h3', 'Well done, little explorer! 🏆'),
        button('Play again', () => startQuiz(pool))
      );
      speech('Well done, little explorer!');
      return;
    }

    const target = rounds[i];
    const q = 'Find the ' + target[0] + '!';
    c.append(
      node('h3', q),
      button('🔊 Listen', () => speech(q))
    );

    const opts = node('div', '', 'options');
    const feedback = node('div', '', 'feedback');
    let solved = false;

    shuffle([target, ...shuffle(pool.filter(x => x !== target)).slice(0, 2)]).forEach(x => {
      const b = document.createElement('button');
      b.className = 'choice';
      b.setAttribute('aria-label', x[0]);

      const img = document.createElement('img');
      img.src = x[1] + '?v=' + Date.now();
      img.alt = x[0];
      img.className = 'choice-image';

       console.log(x[0], x[1]);

      b.appendChild(img);

      b.onclick = () => {
        if (solved) return;

        if (x === target) {
          solved = true;
          b.classList.add('correct');
          feedback.textContent = 'Very good! ⭐';
          speech('Very good!');

          c.append(
            button('Next →', () => {
              i++;
              render();
              if (i < 5) speech('Find the ' + rounds[i][0]);
            })
          );
        } else {
          feedback.textContent = 'Try again! 💛';
          speech('Try again!');
        }
      };

      opts.append(b);
    });

    c.append(opts, feedback);
  }

  render();
}
function ducks(){const c=$('activity-content');let count=5;function render(){c.replaceChildren(node('h3',count===0?'All the ducks are away!':count+' little duck'+(count===1?'':'s')),button('🔊 Listen',()=>speech(String(count)+' little ducks')));const pond=node('div','','pond');for(let i=0;i<count;i++)pond.append(button('🐤',()=>{count--;render();speech(String(count))},'duck'));c.append(pond,node('p','Tap a duck to make it swim away.'));if(count===0)c.append(button('Bring them back!',()=>{count=5;render();speech('Five little ducks!')}))}render()}

function face() {
  const c = $('activity-content');

  const data = [
    ['eyes', '👀'],
    ['nose', '👃'],
    ['mouth', '👄'],
    ['ears', '👂']
  ];

  let i = 0;
  let added = [];

  const instruction = node('h3', 'Find the eyes!');
  const feedback = node('div', '', 'feedback');
  const monster = node('div', '', 'monster-drawing');
  const parts = node('div', '', 'monster-options');

  function prompt() {
    return i === 4
      ? 'Well done! Your monster is ready!'
      : 'Find the ' + data[i][0] + '!';
  }

  function drawMonster() {
    monster.innerHTML = `
      <svg viewBox="0 0 320 230"
           xmlns="http://www.w3.org/2000/svg">

        <!-- Shadow -->
        <ellipse cx="160" cy="213" rx="87" ry="9"
          fill="#DDD3B5"/>

        <!-- Ears -->
        ${added.includes('ears') ? `
          <ellipse cx="72" cy="102" rx="26" ry="32"
            fill="#B69BDD" stroke="#9477BF" stroke-width="3"/>
          <ellipse cx="248" cy="102" rx="26" ry="32"
            fill="#B69BDD" stroke="#9477BF" stroke-width="3"/>
          <ellipse cx="72" cy="102" rx="13" ry="17"
            fill="#E7C3DB"/>
          <ellipse cx="248" cy="102" rx="13" ry="17"
            fill="#E7C3DB"/>
        ` : ''}

        <!-- Horns -->
        <path d="M113 49 Q94 12 116 16 Q138 18 145 44
                 M180 44 Q191 8 210 17 Q225 23 207 53"
          fill="#F3CD70" stroke="#B99B58" stroke-width="3"/>

        <!-- Arms -->
        <path d="M84 126 Q43 106 45 143 Q51 164 88 150
                 M235 126 Q277 106 275 143 Q268 164 232 150"
          fill="#B69BDD" stroke="#9477BF" stroke-width="3"/>

        <!-- Feet -->
        <ellipse cx="124" cy="198" rx="32" ry="17"
          fill="#B69BDD" stroke="#9477BF" stroke-width="3"/>
        <ellipse cx="196" cy="198" rx="32" ry="17"
          fill="#B69BDD" stroke="#9477BF" stroke-width="3"/>

        <!-- Body -->
        <ellipse cx="160" cy="121" rx="86" ry="84"
          fill="#C9AFE9" stroke="#9477BF" stroke-width="3"/>

        <!-- Little spots -->
        <circle cx="100" cy="158" r="5" fill="#AB89D3"/>
        <circle cx="219" cy="164" r="5" fill="#AB89D3"/>
        <circle cx="109" cy="170" r="5" fill="#AB89D3"/>
        <circle cx="207" cy="179" r="5" fill="#AB89D3"/>

        <!-- Eyes -->
        ${added.includes('eyes') ? `
          <ellipse cx="128" cy="89" rx="22" ry="26" fill="white"/>
          <ellipse cx="192" cy="89" rx="22" ry="26" fill="white"/>

          <circle cx="131" cy="92" r="12" fill="#493C43"/>
          <circle cx="195" cy="92" r="12" fill="#493C43"/>

          <circle cx="135" cy="87" r="4" fill="white"/>
          <circle cx="199" cy="87" r="4" fill="white"/>
        ` : ''}

        <!-- Nose -->
        ${added.includes('nose') ? `
          <ellipse cx="160" cy="124" rx="17" ry="12"
            fill="#E99C91" stroke="#CB8075" stroke-width="2"/>
        ` : ''}

        <!-- Mouth -->
        ${added.includes('mouth') ? `
          <path d="M124 149 Q160 166 196 149
                   Q190 187 160 183 Q130 185 124 149Z"
            fill="#65404F"/>
          <ellipse cx="160" cy="175" rx="17" ry="7"
            fill="#F399AB"/>
          <path d="M134 153 L145 157 L140 166Z
                   M175 157 L186 153 L180 166Z"
            fill="white"/>
        ` : ''}

      </svg>
    `;
  }

  function reset() {
    i = 0;
    added = [];

    instruction.textContent = prompt();
    feedback.textContent = '';

    parts.querySelectorAll('button').forEach(b => {
      b.disabled = false;
      b.classList.remove('completed');
    });

    drawMonster();
  }

  c.append(
    instruction,
    button('🔊 Listen', () => speech(prompt())),
    monster,
    parts,
    feedback
  );

  shuffle(data).forEach(([name, emoji]) => {

    const b = button(emoji, () => {

      if (i === 4) return;

      if (name !== data[i][0]) {
        feedback.textContent = 'Try again! 💛';
        speech('Try again!');
        return;
      }

      added.push(name);
      b.disabled = true;
      b.classList.add('completed');

      i++;
      drawMonster();

      instruction.textContent = prompt();

      feedback.textContent = i === 4
        ? 'Your monster is ready! 🎉'
        : 'Very good! ⭐';

      speech(prompt());

    }, 'monster-option');

    b.setAttribute('aria-label', name);
    parts.append(b);
  });

  c.append(button('Start again', reset));

  drawMonster();
}

function links(kind) {

  const c = $('activity-content');

  if (kind === 'story') {

    const stories = [
      {
        title: 'Brown Bear, Brown Bear, What Do You See?',
        image: 'images/brown-bear-book.jpg',
        description: 'Animals & Colours',
        url: 'https://www.youtube.com/watch?v=E7tvOtt1itA'
      },
      {
        title: 'The Very Hungry Caterpillar',
        image: 'images/hungry-caterpillar-book.jpg',
        description: 'Food, Numbers & Colours',
        url: 'https://www.youtube.com/watch?v=Jr-SJj29Oxg'
      }
    ];

    c.append(
      node('p', "Let's read a story together!", 'library-intro')
    );

    const library = node('div', '', 'story-library');

    stories.forEach((story, index) => {

      const card = node('div', '', 'book-card book-' + index);

      const img = document.createElement('img');
      img.src = story.image;
      img.alt = story.title;
      img.className = 'book-cover';

      const link = node('a', '▶ Watch the story', 'watch-btn');
      link.href = story.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      card.append(
        img,
        node('h3', story.title),
        node('p', story.description),
        link
      );

      library.append(card);
    });

    c.append(library);

    c.append(
      node('p', 'One more story, one more adventure! ♡', 'library-intro')
    );

  } else {

const songs = [
    {
      title: 'Hello Song',
      description: 'Greetings',
      id: 'wKXXT244yFI'
    },
    {
      title: 'Five Little Ducks',
      description: 'Numbers & Animals',
      id: 'pZw9veQ76fo'
    },
    {
      title: 'Head, Shoulders, Knees and Toes',
      description: 'Body Parts',
      id: 'RuqvGiZi0qg'
    },
    {
      title: 'Walking Walking',
      description: 'Actions & Movement',
      id: 'r6cJB7k6eEk'
    }
  ];

  c.append(
    node('p', "Let's sing, dance and have fun together!", 'library-intro')
  );

  const library = node('div', '', 'song-library');

  songs.forEach((song, index) => {

    const card = node('div', '', 'song-card song-' + index);

    const img = document.createElement('img');

    img.src = `https://img.youtube.com/vi/${song.id}/hqdefault.jpg`;
    img.alt = song.title;
    img.className = 'song-cover';

    const link = node('a', "▶ Let's sing!", 'watch-btn');

    link.href = `https://www.youtube.com/watch?v=${song.id}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    card.append(
      img,
      node('h3', song.title),
      node('p', song.description),
      link
    );

    library.append(card);

  });

  c.append(library);

  c.append(
    node('p', 'Keep singing, little explorers! ♡', 'library-intro')
  );

  }
}
const titles = {
    colours: 'Colours & Animals',
    ducks: 'Five Little Ducks',
    face: 'Build a Funny Face',
    bag: "Muffin's Mystery Bag",
    songs: 'Sing Along',
    story: 'Story Time'
};

function openActivity(k) {

    document.querySelector('.hero').classList.add('hidden');
    document.querySelector('.cards-grid').classList.add('hidden');

    $('activity-view').classList.remove('hidden');
    $('activity-title').textContent = titles[k];

    $('activity-content').replaceChildren();

    if (k === 'colours') {
        startQuiz(bear);
    } else if (k === 'bag') {
        startQuiz(mixed);
    } else if (k === 'ducks') {
        ducks();
    } else if (k === 'face') {
        face();
    } else {
        links(k);
    }

    window.scrollTo(0, 0);
}

function goHome() {
    if (currentAudio) {
  currentAudio.pause();
  currentAudio.currentTime = 0;
}

    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
    }

    $('activity-view').classList.add('hidden');

    document.querySelector('.hero').classList.remove('hidden');
    document.querySelector('.cards-grid').classList.remove('hidden');

    window.scrollTo(0, 0);
}