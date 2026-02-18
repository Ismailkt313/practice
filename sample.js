process.on('message', (callback) => {
    let abc = callback + '82220'
    process.send(abc)
})