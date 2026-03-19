export function isAuthenticated(req,res,next){
  if(req.session.useId){
    next();
  }
  else{
    res.redirect("/login")
  }
}
