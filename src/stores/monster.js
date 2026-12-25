import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

const CHRISTMAS_KEY = 'barcodebusters_christmas';

// クリスマスバージョンで差し替えるモンスター画像（レベル: 画像）
const CHRISTMAS_IMAGES = {
  5: '/images/black_santa.png',
};

export const MonsterStore = defineStore('monster', () => {
  const currentLevel=ref(1);
  const monsters = ref([]);

  monsters.value=[
    [1,'/images/p276.png',100,900000,'/images/haikei1.png'],
    [2,'/images/p223.png',300,900000,'/images/haikei2.png'],
    [3,'/images/p508.png',500,900000,'/images/haikei3.png'],
    [4,'/images/p112.png',1000,900000,'/images/haikei4.png'],
    [5,'/images/p124.png',5000,1200000,'/images/haikei5.png'],
    [6,'/images/onepiece20_santaisyou.png',10000,1200000,'/images/haikei6.png'],
    [7,'/images/onepiece18_linlin_kaido.png',50000,1200000,'/images/haikei7.png']
  ]

  // クリスマスバージョンのON/OFF（このブラウザに保存）
  const isChristmas = ref(localStorage.getItem(CHRISTMAS_KEY) === '1');
  watch(isChristmas, (on) => localStorage.setItem(CHRISTMAS_KEY, on ? '1' : '0'));

  const monsterStatus = computed(() => {
    const status = monsters.value.find(monster => monster[0] === currentLevel.value);
    const christmasImage = CHRISTMAS_IMAGES[currentLevel.value];
    if (!status || !isChristmas.value || !christmasImage) return status;
    return [status[0], christmasImage, ...status.slice(2)];
  });

  return { currentLevel, monsters, monsterStatus, isChristmas }
})
