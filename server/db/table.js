const pool = require('./pool');
const { execRelease } = require('../utils/dbExcepFinally');

exports.loadSchemaTableList = async (user, data) => {
  const client = await pool.connect();
  try {
    const querySelect = `
      select *
        from pg_catalog.pg_tables
       where schemaname = 'public'
       order by tablename
    `;
    // const queryParam = [];
    const { rows: result } = await client.query(querySelect);
    return result;
  } catch (error) {
    throw error;
  } finally {
    execRelease(client);
  }
};

exports.loadSchemaTableColumnList = async (user, data) => {
  const client = await pool.connect();
  try {
    if (!data?.tableName) return "";
    const querySelect = `
      select *
        from information_schema.columns
       where table_schema = 'public'
         --and table_name like '%' || '' || '%'
       order by table_name
    `;
    // const queryParam = [data.tableName];
    const { rows: result } = await client.query(querySelect);
    return result;
  } catch (error) {
    throw error;
  } finally {
    execRelease(client);
  }
};
