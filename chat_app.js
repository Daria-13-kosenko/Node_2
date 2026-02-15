const EventEmmiter = require('events')
const chatEmitter = new EventEmmiter()

function sendMessage(user, message, emitter) {
  emitter.emit('message', user, message)
}

chatEmitter.on('message', (user, message) => {
  console.log(`${user}: ${message}`)
})

sendMessage('Daria', 'Hello everyone!', chatEmitter)
sendMessage('Alex', 'Hi Daria!', chatEmitter)
sendMessage('Maria', 'Good evening!', chatEmitter)
sendMessage('Daria', 'How are you?', chatEmitter)
