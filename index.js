const JSONServer = require('json-server')

const busappServer = JSONServer.create()

const middleware = JSONServer.defaults()

const router = JSONServer.router("db.json")

const PORT = 3000 || process.env.PORT

busappServer.use(middleware)

busappServer.use(router)

busappServer.listen(PORT,()=>{
    console.log(`busapp started at port number ${PORT}`);
    
})