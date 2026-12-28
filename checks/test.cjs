const {chromium}=require('playwright-core')
;(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await browser.newPage({viewport:{width:1360,height:900}})
p.on('pageerror',e=>console.log(e.message))
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,160))})
await p.goto('http://localhost:5173/',{waitUntil:'networkidle'})
await p.waitForTimeout(3000)
await p.screenshot({path:'screen.png'})
}finally{await browser.close()}
})()
