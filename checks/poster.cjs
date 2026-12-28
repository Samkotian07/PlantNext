const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1440,height:900}})
await p.goto('http://localhost:5173',{waitUntil:'networkidle'})
await p.waitForSelector('canvas')
await p.waitForSelector('.loader',{state:'hidden'})
await p.addStyleTag({content:'html,body,.hero{background:transparent!important}.stage{filter:none}.stage:before,.hero:before,.contours{display:none}'})
await p.waitForTimeout(1500)
await p.locator('canvas').screenshot({path:'public/farm-preview.png',omitBackground:true})
}finally{await b.close()}
})()
