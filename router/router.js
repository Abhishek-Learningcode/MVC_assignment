const express = require('express');
const { showBook, add1, insertBook, deleteBook } = require('../controller/bookcontroller');
const { showMember, add2, insertMember, deleteMember } = require('../controller/membercontroller');

const router = express.Router();

router.get("/",showBook);
router.get("/insert",add1);
router.post("/insert",insertBook);
router.delete("/delete/:id",deleteBook);

router.get("/",showMember);
router.get("/insert",add2);
router.post("/insert",insertMember);
router.delete("/delete/:id",deleteMember);
module.exports=router;