import "dotenv/config";
import express from "express";
import path from "path";
import blogRoutes from "./routes/blogRoutes.js";
import { fileURLToPath } from 'url';
import expressLayouts from "express-ejs-layouts";
import session from "express-session";




// Recreate __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();
const PORT = 3000;

function isAuthenticated(req,res,next){
  if(req.session.useId){
    next();
  }
  else{
    redirect("/login")
  }
}

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use(expressLayouts);
app.set('layout', 'layouts/layout');
app.use(session({
    secret:"mysecretkey",
    resave:false,
    saveUninitialized:false
}));
app.use((req,res,next)=>{
    res.locals.userId = req.session.userId || null;
    next();
});

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/',blogRoutes);
// 404 Handler
app.use((req, res) => {
    res.status(404).send('404 - Page Not Found');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
