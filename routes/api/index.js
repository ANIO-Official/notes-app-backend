const router = require('express').Router();
const noteRoutes = require('./noteRoutes');

router.use('/notes', noteRoutes);
router.use((req, res) => { //base
  res.send('<h1>Notes App API</h1>');
})
 
module.exports = router;