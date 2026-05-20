/* eslint-disable max-len */
const os = require('os');
const { Pool, types } = require('pg');
const config = require('../config');

// types.setTypeParser(types.builtins.INT2, parseFloat);
// types.setTypeParser(types.builtins.INT4, parseFloat);
types.setTypeParser(types.builtins.INT8, parseFloat);
// types.setTypeParser(types.builtins.FLOAT4, parseFloat);
// types.setTypeParser(types.builtins.FLOAT8, parseFloat);
types.setTypeParser(types.builtins.NUMERIC, parseFloat);
const pool = new Pool(config);
const { customConsoleLog, customConsoleError } = require('../utils/console');

pool.on('connect', (client) => {
  customConsoleLog(`> ${os.platform()} | ${os.hostname()}(${os.userInfo().username}) - ${client.processID} : connected`);
  const { totalCount, idleCount, waitingCount, expiredCount } = pool;
  // console.log(`DB Count: total=${totalCount}/idle=${idleCount}/waiting=${waitingCount}/expired=${expiredCount}`);
  
  // pool.totalCount
  // 현재 풀에 존재하는 클라이언트(connection) 전체 개수
  // idle + active + expired 포함
  // 풀을 만들고 나서 새 커넥션이 열리면 증가, 커넥션이 닫히면 감소

  // pool.idleCount
  // 현재 풀에 있지만 사용 중이 아닌(connection.release()로 반환된) 커넥션 개수
  // 다시 pool.connect() 호출되면 이 idle 커넥션 중 하나를 재사용

  // pool.waitingCount
  // pool.connect() 요청은 들어왔는데, idle 커넥션이 없어서 대기 중인 요청 개수
  // 즉 커넥션 풀에서 병목이 걸릴 때 여기 값이 커짐
  // 예: poolSize=10인데 동시에 20개 요청 → 10개는 실행, 나머지 10개는 여기서 대기  

  // pool.expiredCount
  // 만료된 커넥션 개수 (pg-pool 최신 버전에 추가됨)
  // idleTimeoutMillis 같은 옵션에 의해 만료되었거나, 연결이 죽어서 풀에서 제거 대기 중인 커넥션
  // 정상 동작 중에는 거의 0, 값이 자주 늘어난다면 연결이 자주 끊긴다는 뜻

  // pool.listenerCount([eventName])
  // Node.js의 EventEmitter API에서 오는 메서드
  // 특정 이벤트('error', 'connect', 'acquire', 'remove' 등)에 등록된 리스너 개수를 반환
  // 인자 없이 호출하면 전체 이벤트 리스너 수, pool.listenerCount('error') 하면 error 이벤트 리스너 수
});

// pool.on('acquire', (client) => {
// console.log('client acquired : ', `${config.USERDOMAIN}(${config.USERNAME}) - ${client.processID}`);
// });

// pool.on('remove', (client) => {
// customConsoleLog(`> ${os.platform()} | ${os.hostname()}(${os.userInfo().username}) - ${client.processID} : removed`);
// })

pool.on('error', (err, client) => {
  if (err) customConsoleError(`> ${os.platform()} | ${os.hostname()}(${os.userInfo().username}) - ${client.processID} : error => `, err);
  if (client) client.release();
});

// exit process & close Pool
const closePoolandExit = async () => {
  customConsoleLog('\u001b[33m', 'Pool closing', '\u001b[0m');
  try {
    await pool.end();
    customConsoleLog('\u001b[33m', 'Pool closed', '\u001b[0m');
    process.exit(0);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

process.once('SIGTERM', async () => {
  customConsoleLog('SIGTERM');
  await closePoolandExit();
});

process.once('SIGINT', async () => {
  customConsoleLog('SIGINT'); // Ctrl+C
  await closePoolandExit();
});

process.once('uncaughtException', async (err) => {
  customConsoleError('uncaughtException', err);
  await closePoolandExit();
});

module.exports = pool;
