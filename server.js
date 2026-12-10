
require('dotenv').config();
const express=require('express'),mongoose=require('mongoose'),multer=require('multer'),nodemailer=require('nodemailer'),jwt=require('jsonwebtoken');
const E=process.env,app=express();
const path = require('path');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

const Product=mongoose.model('Product',new mongoose.Schema({name:String,category:String,short:String,description:String,
 features:[String],applications:[String],packSizes:[String],price:String,images:[String],datasheet:String,msds:String,featured:Boolean},{timestamps:true}));
const Enquiry=mongoose.model('Enquiry',new mongoose.Schema({name:String,phone:String,email:String,company:String,message:String,product:String},{timestamps:true}));
const Setting=mongoose.model('Setting',new mongoose.Schema({key:{type:String,unique:true},value:String}));
const Subscriber=mongoose.model('Subscriber',new mongoose.Schema({email:{type:String,unique:true}},{timestamps:true}));

const auth=(req,res,next)=>{try{jwt.verify((req.headers.authorization||'').replace('Bearer ',''),E.JWT_SECRET);next()}catch{res.status(401).json({error:'Unauthorised'})}};
const wrap=f=>(req,res)=>f(req,res).catch(e=>{console.error(e);res.status(500).json({error:e.message})});

const mailer=E.SMTP_HOST?nodemailer.createTransport({host:E.SMTP_HOST,port:+E.SMTP_PORT||587,secure:+E.SMTP_PORT===465,auth:{user:E.SMTP_USER,pass:E.SMTP_PASS}}):null;
const send=async(to,subject,text)=>{if(!mailer||!to)return;try{await mailer.sendMail({from:E.FROM_EMAIL,to,subject,text})}catch(e){console.error('Mail failed:',e.message)}};

// Database connection middleware for Vercel
app.use('/api',async(req,res,next)=>{
 try{
  await connectDB();
  next();
 }catch(e){
  console.error('Mongo connection failed:',e.message);
  res.status(500).json({error:'Database connection failed'});
 }
});

// Public
app.get('/api/config',(q,r)=>r.json({whatsapp:E.WHATSAPP_NUMBER||''}));
app.get('/api/products',wrap(async(q,r)=>r.json(await Product.find().sort({createdAt:-1}))));
app.get('/api/products/:id',wrap(async(q,r)=>r.json(await Product.findById(q.params.id))));
app.get('/api/settings',wrap(async(q,r)=>r.json(Object.fromEntries((await Setting.find()).map(s=>[s.key,s.value])))));
app.post('/api/enquiry',wrap(async(q,r)=>{
 const{name,phone,email,company,message,product}=q.body;
 if(!name||!phone)return r.status(400).json({error:'Name and phone are required'});
 const e=await Enquiry.create({name,phone,email,company,message,product});
 const body=`New enquiry\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email||'-'}\nCompany: ${company||'-'}\nProduct: ${product||'-'}\n\n${message||''}`;
await Promise.all([
  send(E.ADMIN_EMAIL||E.FROM_EMAIL,`New enquiry from ${name}`,body),
  email&&send(email,'We received your enquiry - Dhruv Enterprises',`Hi ${name},\n\nThank you for contacting Dhruv Enterprises. Our team will reach out to you shortly.`)
]);
r.json({ok:true,id:e._id});
}));
app.post('/api/subscribe',wrap(async(q,r)=>{await Subscriber.updateOne({email:q.body.email},{email:q.body.email},{upsert:true});r.json({ok:true})}));

// Admin
app.post('/api/admin/login',(q,r)=>{
 if(q.body.user===E.ADMIN_USER&&q.body.pass===E.ADMIN_PASS)return r.json({token:jwt.sign({a:1},E.JWT_SECRET,{expiresIn:'12h'})});
 r.status(401).json({error:'Wrong username or password'});
});
app.post('/api/admin/products',auth,wrap(async(q,r)=>r.json(await Product.create(q.body))));
app.put('/api/admin/products/:id',auth,wrap(async(q,r)=>r.json(await Product.findByIdAndUpdate(q.params.id,q.body,{new:true}))));
app.delete('/api/admin/products/:id',auth,wrap(async(q,r)=>{await Product.findByIdAndDelete(q.params.id);r.json({ok:true})}));
app.get('/api/admin/enquiries',auth,wrap(async(q,r)=>r.json(await Enquiry.find().sort({createdAt:-1}))));
app.delete('/api/admin/enquiries/:id',auth,wrap(async(q,r)=>{await Enquiry.findByIdAndDelete(q.params.id);r.json({ok:true})}));
app.put('/api/admin/settings',auth,wrap(async(q,r)=>{
 for(const[k,v]of Object.entries(q.body))await Setting.updateOne({key:k},{key:k,value:v},{upsert:true});r.json({ok:true});
}));
app.get('/api/admin/subscribers',auth,wrap(async(q,r)=>r.json(await Subscriber.find())));
app.post('/api/admin/newsletter',auth,wrap(async(q,r)=>{
 const subs=await Subscriber.find();for(const s of subs)await send(s.email,q.body.subject,q.body.text);r.json({sent:subs.length});
}));

// Image / PDF upload -> GitHub repo
const up=multer({storage:multer.memoryStorage(),limits:{fileSize:25*1024*1024}});
app.post('/api/admin/upload',auth,up.single('file'),wrap(async(q,r)=>{
 if(!q.file)return r.status(400).json({error:'No file'});
 const name=`${Date.now()}-${q.file.originalname.replace(/[^\w.-]/g,'_')}`;
 const p=`${E.GITHUB_IMAGE_DIR||'uploads'}/${name}`;
 const res=await fetch(`https://api.github.com/repos/${E.GITHUB_OWNER}/${E.GITHUB_REPO}/contents/${p}`,{method:'PUT',
  headers:{Authorization:`Bearer ${E.GITHUB_TOKEN}`,'Content-Type':'application/json',Accept:'application/vnd.github+json'},
  body:JSON.stringify({message:`Upload ${name}`,content:q.file.buffer.toString('base64'),branch:E.GITHUB_BRANCH||'main'})});
 if(!res.ok)return r.status(502).json({error:'GitHub: '+(await res.text())});
 r.json({url:`https://raw.githubusercontent.com/${E.GITHUB_OWNER}/${E.GITHUB_REPO}/${E.GITHUB_BRANCH||'main'}/${p}`});
}));

// Demo seed
const img=s=>`https://picsum.photos/seed/${s}/800/600`;
const demo=[
 ['Addition Cure Silicone Rubber','PlatSil 2040 Addition Cure','Platinum-cured, low shrinkage silicone for precision moulds.'],
 ['Addition Cure Silicone Rubber','PlatSil 3050 Food Grade','Odourless, food-safe silicone for kitchenware and baby products.'],
 ['Condensation Cure Silicone Rubber','CondSil 25 Mould Maker','Easy-to-use tin-cured silicone for casting and prototyping.'],
 ['High Tear Strength Silicone','TearMax 60 HT','Tough silicone that survives hundreds of demoulds.'],
 ['Fast Cure Silicone','QuickSet 10 Fast Cure','Demould in 30 minutes. Built for high-volume production.'],
 ['Primers','BondPrime P-100','Primer that bonds silicone to metal, glass and plastics.']];

// Cached MongoDB connection for local and Vercel deployment
let dbPromise=null;

const connectDB=async()=>{
 if(!dbPromise){
  dbPromise=mongoose.connect(E.MONGO_URI).then(async()=>{
   if(!(await Product.countDocuments()))await Product.insertMany(demo.map(([category,name,short],i)=>({category,name,short,
    description:short+' Supplied with a technical datasheet and MSDS. Replace this demo text from the admin panel.',
    features:['Consistent batch quality','Excellent flow and de-airing','Long mould life','Low shrinkage'],
    applications:['Mould making','Electronics potting','Gaskets & seals','Prototyping'],packSizes:['1 kg','5 kg','20 kg'],price:'On request',images:[img('dhruv'+i)],featured:i<3})));

   console.log('MongoDB connected successfully');
   return mongoose.connection;
  }).catch(e=>{
   dbPromise=null;
   throw e;
  });
 }
 return dbPromise;
};

// Start server only when running locally
if(!process.env.VERCEL){
 connectDB().then(()=>{
  app.listen(E.PORT||3000,()=>console.log('Running on http://localhost:'+(E.PORT||3000)));
 }).catch(e=>console.error('Mongo connection failed:',e.message));
}

// Export Express application for Vercel
module.exports=app;
