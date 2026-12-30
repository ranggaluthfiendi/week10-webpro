require("dotenv/config")
const db=new(require("@prisma/client").PrismaClient)()
if(new URL(process.env.DATABASE_URL).hostname!=="127.0.0.1")throw Error("Lokal saja")
db.student.createMany({skipDuplicates:true,data:Array.from({length:1500},(_,i)=>({nim:String(100000000001+i),nama:['Dina','Raka','Tari','Dimas'][i%4]+' Demo '+(i+1),jurusan:['Informatika','Sistem Informasi','Teknik Elektro'][i%3]}))}).then(console.log).finally(()=>db.$disconnect())
