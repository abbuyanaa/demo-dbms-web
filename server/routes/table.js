const express = require('express');
const router = express.Router();

const {
  loadSchemaTableList,
  loadSchemaTableColumnList
} = require('../db/table');

router.get('/loadSchemaTableList', async (req, res, next) => {
  try {
    const result = await loadSchemaTableList(req.user, req.body);
    // if (!result) return res.status(500).send(dbMessage[req.locale.toString()].databaseError);
    if (!result) return res.status(500).send('DB Error');
    return res.status(200).json(result);
  } catch (error) {
    console.error(`[${req.originalUrl}] Error:`, error);
    next(error);
  }
});

router.post('/loadSchemaTableColumnList', async (req, res, next) => {
  try {
    const result = await loadSchemaTableColumnList(req.user, req.body);
    // if (!result) return res.status(500).send(dbMessage[req.locale.toString()].databaseError);
    if (!result) return res.status(500).send('DB Error');
    return res.status(200).json(result);
  } catch (error) {
    console.error(`[${req.originalUrl}] Error:`, error);
    next(error);
  }
});

module.exports = router;
