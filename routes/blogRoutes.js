import express from "express";
const router = express.Router();



// In-memory storage
let blogs = [
    {
        id: "1",
        title: "First Blog",
        author: "Admin",
        content: "This is the first blog content.",
        createdAt: "24 Feb 2026"
    },
    {
        id: "2",
        title: "Second Blog",
        author: "Admin",
        content: "This is the second blog content.",
        createdAt: "24 Feb 2026"
    },
    {
        id: "3",
        title: "Third Blog",
        author: "Admin",
        content: "This is the third blog content.",
        createdAt: "24 Feb 2026"
    }
    
    
];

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
router.get('/', (req, res) => {
    const pinnedBlogs = blogs.slice(0, 3);

    res.render('index', {
        title: 'Home',
        blogs: blogs,
        pinnedBlogs: pinnedBlogs
    });
});

// All Blogs Page
router.get('/blogs', (req, res) => {
    res.render('blogs', {
        title: 'All Blogs',
        blogs: blogs
    });
});

// Create Blog Page
router.get('/create', (req, res) => {
    res.render('create',{
        title: 'Create Blog'
    });
});

// Handle Blog Creation
router.post('/create', (req, res) => {
    const { title, author, content } = req.body;

    // Basic validation
    if (!title || !author || !content) {
        return res.status(400).send('All fields are required');
    }

    const newBlog = {
        id: Date.now().toString(),
        title,
        author,
        content,
        createdAt: new Date().toLocaleDateString()
    };

    // Add newest blog at beginning
    blogs.unshift(newBlog);

    res.redirect('/');
});

// Blog Detail Page
router.get('/blogs/:id', (req, res) => {
    const blog = blogs.find(b => b.id === req.params.id);

    if (!blog) {
        return res.status(404).send('Blog not found');
    }

    res.render('blog-detail', {
        title: blog.title,
        blog: blog
    });
});

//Update the Post
router.get("/blogs/edit/:id", (req,res) => {
    const blog = blogs.find(b => b.id === req.params.id);

    if (!blog) {
        return res.status(404).send('Blog not found');
    }
    res.render("blog-edit",{blog});

});
router.post("/blogs/update/:id",(req,res) =>{
    const id = req.params.id;
    const blog = blogs.find(b => b.id === req.params.id);

    if (!blog) {
        return res.status(404).send('Blog not found');
    }
    blog.title = req.body.title;
    blog.content = req.body.content;
    blog.createdAt = new Date().toLocaleDateString();

    res.redirect("/blogs/"+id);

});

// Delete the Blog
router.post("/blogs/delete/:id", (req,res) => {
    const id = req.params.id;
    console.log(id);
    const index = blogs.findIndex(b => b.id == id);
    console.log(index);
    if(index ===-1){
        res.send("Blog is not found");
        res.redirect("/blogs");
    }
    blogs.splice(index,1);
    res.redirect("/blogs");
});

export default router;
