import express from "express";
import pool from "../db.js";
import bcrypt from "bcrypt";
import { isAuthenticated } from "../middleware/auth.js";
const router = express.Router();







// In-memory storage
// let blogs = [
//     {
//         id: "1",
//         title: "First Blog",
//         author: "Admin",
//         content: "This is the first blog content.",
//         createdAt: "24 Feb 2026"
//     },
//     {
//         id: "2",
//         title: "Second Blog",
//         author: "Admin",
//         content: "This is the second blog content.",
//         createdAt: "24 Feb 2026"
//     },
//     {
//         id: "3",
//         title: "Third Blog",
//         author: "Admin",
//         content: "This is the third blog content.",
//         createdAt: "24 Feb 2026"
//     }
    
    
// ];

/*
Blog Object Structure:
{
  id: String,
  title: String,
  author: String,
  content: String,
  createdAt: String
}
*/

// Home Page
router.get('/home',isAuthenticated, async (req, res) => {
    const pinnedResult = await pool.query("SELECT * FROM blogs WHERE pinned = true ORDER BY created_at DESC LIMIT 3");
    const allbogsResult = await pool.query("SELECT * FROM blogs ORDER BY created_at DESC");
    
    let quote = "Stay motivated and keep building.";

     try {

    const response = await axios.get(
      "https://quotes-inspirational-quotes-motivational-quotes.p.rapidapi.com/quote",
      {
        params: { token: "ipworld.info" },
        headers: {
          "x-rapidapi-key": "a72e75cda2msh7305a6fce4940dap138673jsna44fa8fe9609",
          "x-rapidapi-host":
            "quotes-inspirational-quotes-motivational-quotes.p.rapidapi.com",
        },
      }
    );
    quote = response.data.text+"  -"+response.data.author; 
    // console.log(quote);

  } catch (error) {
    console.log("Quote API error:", error.message);
  }

    res.render('index', {
        title: 'Home',
        blogs: allbogsResult.rows,
        pinnedBlogs: pinnedResult.rows,
        quote: quote,
        page:"home"
    });

});

// All Blogs Page
router.get('/blogs',isAuthenticated, async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    // console.log(page);
    // console.log(req.query);
    const limit = 5;
    const offset = ( page-1 ) * limit;
    try{
      const result = await pool.query("SELECT * FROM blogs ORDER BY created_at DESC LIMIT $1 OFFSET $2",[limit,offset]);
      const countResult = await pool.query("SELECT COUNT(*) FROM blogs");
      const totalblogs = parseInt(countResult.rows[0].count);
      const totalpages = Math.ceil(totalblogs/limit);
      res.render('blogs', {
        title: 'All Blogs',
        blogs: result.rows,
        searchQuery: false,
        currentPage:page,
        totalpages:totalpages
    });
    } catch(err){
      console.error(err);
      res.send("Error Landing Blogs");
    }
    
});

// Create Blog Page
router.get('/create',isAuthenticated, (req, res) => {
    res.render('create',{
        title: 'Create Blog'
    });
});

// Handle Blog Creation
router.post('/create',isAuthenticated, async(req, res) => {
    const { title, author, content } = req.body;
    // console.log(req.body.pinned);
    const pinned = req.body.pinned ? true: false;
    // console.log(pinned);
    await pool.query(
      "INSERT INTO blogs (title, author, content, pinned) VALUES ($1, $2, $3, $4)",[title,author,content,pinned]);
    
    res.redirect('/home');
});

// Blog Detail Page
router.get('/blogs/:id',isAuthenticated, async(req, res) => {
    const id = req.params.id;
    const result = await pool.query("SELECT * FROM blogs WHERE id = $1",[id]);
    // console.log(result.rows[0]);
    res.render("blog-detail",{blog:result.rows[0]});
    
});

//Update the Post
router.get("/blogs/edit/:id",isAuthenticated, async (req,res) => {
    const id = req.params.id;
    const blog = await pool.query("SELECT * FROM blogs WHERE id = $1",[id]);

    if (!blog) {
        return res.status(404).send('Blog not found');
    }
    
    res.render("blog-edit",{blog:blog.rows[0]});

});
router.post("/blogs/update/:id",isAuthenticated,async (req,res) =>{
    const id = req.params.id;
    const {title, content, author} = req.body;
    console.log(req.body)
    await pool.query("UPDATE blogs SET title = $1, content = $2,author =$4  WHERE id = $3",[title,content,id,author]);    
    res.redirect("/blogs");
});

// Delete the Blog
router.post("/blogs/delete/:id",isAuthenticated, async (req,res) => {
    const id = req.params.id;
    await pool.query("DELETE FROM blogs WHERE id = $1",[id]);
    res.redirect("/blogs");
});

//API call



import axios from "axios";

router.get("/home",isAuthenticated, async (req, res) => {

  let quote = "Stay motivated and keep building.";

  try {

    const response = await axios.get(
      "https://quotes-inspirational-quotes-motivational-quotes.p.rapidapi.com/quote",
      {
        params: { token: "ipworld.info" },
        headers: {
          "x-rapidapi-key": "a72e75cda2msh7305a6fce4940dap138673jsna44fa8fe9609",
          "x-rapidapi-host":
            "quotes-inspirational-quotes-motivational-quotes.p.rapidapi.com",
        },
      }
    );
    // console.log(response);
    // console.log(quote);
    quote = response.data.text; 
    // console.log(quote);

  } catch (error) {
    console.log("Quote API error:", error.message);
  }

  res.render("index", { quote });

});

//Pin unpin Route
router.post("/blogs/pin/:id",isAuthenticated, async (req,res)=>{
    const id = req.params.id;
    const pinnedCount = await pool.query("SELECT COUNT(*) FROM blogs WHERE pinned = true");
    // console.log(pinnedCount);
    if (pinnedCount.rows[0].count >= 3){
        return res.send("Only 3 blogs can be Pinned");

    }
    await pool.query("UPDATE blogs SET pinned = NOT pinned Where id = $1",[id]);
    res.redirect("/home");
});

// Landing page
router.get("/",async (req,res)=>{
  let quote = "Stay motivated and keep building.";

  try {

    const response = await axios.get(
      "https://quotes-inspirational-quotes-motivational-quotes.p.rapidapi.com/quote",
      {
        params: { token: "ipworld.info" },
        headers: {
          "x-rapidapi-key": "a72e75cda2msh7305a6fce4940dap138673jsna44fa8fe9609",
          "x-rapidapi-host":
            "quotes-inspirational-quotes-motivational-quotes.p.rapidapi.com",
        },
      }
    );
    // console.log(response);
    // console.log(quote);
    quote = response.data.text; 
    // console.log(quote);

  } catch (error) {
    console.log("Quote API error:", error.message);
  }
  res.render("landing",{
    userId:null,page:"unauthorised",btn:"landing",quote:quote
  });
});

// SignUp
router.get("/sign-up",(req,res)=>{
  res.render("signup",{page:"unauthorised"});
});

router.post("/sign-up", async (req,res)=>{
  const {email,username,password} = req.body;
  const hashPassword = await bcrypt.hash(password,10);
  await pool.query("INSERT INTO users (username,email,password) VALUES($1,$2,$3)",[username,email,hashPassword]);
  res.redirect("/login");
})

// login
router.get("/login",(req,res)=>{
res.render("login",{page:"unauthorised"});
});

router.post("/login", async (req,res) =>{
  const {email,username,password} = req.body;
  const result = await pool.query("SELECT * FROM users WHERE email = $1",[email]);
  if(result === 0){
    return res.send("User Not Found!");
  }
  const user = result.rows[0];
  // console.log(user);
  if(username!==user.username){
    // console.log(username);
    // console.log(user.username);
    return res.send("Incorrect Username!");
  }
  const isMatch = await bcrypt.compare(password,user.password);
  // console.log(isMatch);
  // console.log(bcrypt.password);
  if(!isMatch){
    return res.send("Incorrect Password");
  }
  req.session.useId = user.id;
  // console.log(user.id)
  // console.log(req.session.useId)

  res.redirect("/home");
});

//logOut


router.get("/logout",(req,res)=>{
  req.session.destroy();
  res.redirect("/");
});

//Search box
router.get("/search",isAuthenticated, async(req,res)=>{
  try{
    const query = req.query.query;
    const page = parseInt(req.query.page) || 1 ;
    console.log(page);
    const limit = 5;
    const offset = (page-1)*limit;
    const countResult = await pool.query("SELECT COUNT(*) FROM blogs");
    const totalblogs = parseInt(countResult.rows[0].count);
    const totalpages = Math.ceil(totalblogs/limit);
    const result = await pool.query(`SELECT * FROM blogs WHERE title ILIKE $1 OR content ILIKE $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3`,[`%${query}%`,limit,offset]);
    res.render("blogs",{blogs:result.rows,searchQuery:query,currentPage:page,totalpages:totalpages});
  } catch(err) {
    console.error(err);
    res.send("Error Searching blogs");
  }
});


export default router;
