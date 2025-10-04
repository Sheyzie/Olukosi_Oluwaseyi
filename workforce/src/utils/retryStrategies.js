function exponentialBackoff(count) {
    count = parseInt(count)? parseInt(count) : 0
    return 1000 * (2 ** count)
}


module.exports = {
    exponentialBackoff
}