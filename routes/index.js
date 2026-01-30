const router = require('express').Router();
const apiRoutes = require('./api');
 
router.use('/api', apiRoutes);
 
router.use((req, res) => { //base
  res.send('<h1>Notes App Landing</h1>');
});
 
module.exports = router;