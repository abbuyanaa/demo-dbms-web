exports.customConsoleLog = (...args) => console.log('\u001b[1m\x1b[38;5;208m[CMIT-Backend]\u001b[0m', ...args, '\u001b[0m');
exports.customConsoleError = (...args) => console.log('\u001b[1m\x1b[38;5;208m[CMIT-Backend]\u001b[0m', '\u001b[31m>>>> ', ...args, '\u001b[0m');
