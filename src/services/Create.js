const Connection = require('../database/Connection')

module.exports = async (username, password) => {
    try {
        const query = `INSERT INTO ` + 
                    `users ` +
                    `VALUES` +
                    `(null, '${username}', '${password}')`

    await Connection(query)
    
    return true 
    } catch (err) {
        return false
    }
}