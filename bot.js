require('http').createServer((req,res)=>{res.end('Bot is online')}).listen(process.env.PORT || 10000);
const mineflayer = require('mineflayer')

function startBot() {
  const bot = mineflayer.createBot({
    host: 'mangoosmp.mcsh.gg',
    port: 25565,
    username: 'MangoBot',
    version: '1.20.1'
  })

  bot.on('spawn', () => {
    console.log('Bot join ho gaya!')
  })

  bot.on('end', () => {
    console.log('Bot disconnect, 5 sec me wapas...')
    setTimeout(startBot, 5000)
  })

  bot.on('error', (err) => {
    console.log('Error:', err.message)
  })
}

startBot()
