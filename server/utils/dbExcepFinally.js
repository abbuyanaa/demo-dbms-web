exports.execRollback = async (client) => {
  // execRollback(client);
  try {
    if (client) await client.query('ROLLBACK');
  } catch (rollbackError) {
    // console.error(`${req.originalUrl} Rollback Error:`, rollbackError);
    console.error('Rollback Error:', rollbackError);
  }
};

exports.execRelease = (client) => {
  // execRelease(client);
  try {
    if (client) client.release();
  } catch (error) {
    // console.error(`[${req.originalUrl}] Failed to close connection:`, error);
    console.error('Failed to close connection:', error);
  }
};
