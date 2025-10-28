import { Router } from 'express';
let router = Router();

router.get('/', function(req, res, next) {
    res.json({
        name: 'Home page'
    });
});

export default router;