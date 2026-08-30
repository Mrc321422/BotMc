const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Bot 7/24 Aktif!'));
app.listen(3000, () => console.log('Web sunucusu hazir.'));

const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'HorizonSmpTr.aternos.me', 
  port: 45258, // Aternos dinamik portun                     
  username: '24_7', 
  version: '1.21.11'
})

bot.on('spawn', () => {
  console.log('Bot girdi! 10 saniye sonra hareket dongusu basliyor...');
  setTimeout(() => {
    setInterval(() => {
      if (!bot.entity) return
      const sans = Math.random()
      if (sans < 0.3) { bot.look(Math.random() * Math.PI * 2, 0) }
      else if (sans < 0.6) {
        bot.setControlState('right', true)
        setTimeout(() => bot.setControlState('right', false), 200)
      } else {
        bot.setControlState('left', true)
        setTimeout(() => bot.setControlState('left', false), 200)
      }
    }, 4000)
  }, 10000)
})

bot.on('death', () => bot.respawn())
bot.on('error', err => console.log('Hata:', err.message))
bot.on('end', () => console.log('Baglanti kesildi.'))
