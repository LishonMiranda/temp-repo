// const path = require('path')

// // console.log(path.sep); -> /

// const filePath = path.join('/content/', 'subfolder', 'test.txt')

// console.log(filePath);

// const base = path.basename(filePath)
// console.log(base);

// const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt')

// console.log(absolute);

//--

// const {readFileSync, writeFileSync} = require('fs')

// const first = readFileSync('./subfolder/first_text.txt', 'utf-8');

// console.log(first);

// writeFileSync('./subfolder/second_text.txt', 
//     `Here is the result : ${first}`, {flag: 'a'}
// )

// // flag a -> append

//--

// const {readFile, writeFile} = require('fs')

// readFile('./subfolder/first_text.txt', 'utf8', (err, result)=>{
//     if (err) {
//         console.log(err);
//         return  
//     }
//     const first = result;
//     readFile('./subfolder/second_text.txt', 'utf-8', (err, result)=>{
//         if (err) {
//         console.log(err);
//         return  
//     }
//     const second = result;
//     writeFile('/subfolder/result-sync.txt', `Here is the result ${first} and ${second}`,(err, result)=>{
//         if (err) {
//             console.log(err);
//             return
//             }
//         console.log(result);
        
//     })
//     })
// })

//--
// const http = require('http')

// const server = http.createServer((req, res)=>{
//     if (req.url == '/'){
//         res.end('Welcome to our home page.')
//     }
//     // console.log(req);   
//     if (req.url == '/about') {
//         res.end('Here is our short story')
//     }
//    res.end(`
//     <h1>OOPS!</h1>
//     <p> We can't seem to find the page you are looking for....
//     </p>
//     <a href='/'> BACK HOME </a>
//     `)
    
// })

// server.listen(5000)


// ---

const _ = require('lodash')

const items = [1, [2, [3, 4]]]

const newItems = _.flattenDeep(items)

console.log(newItems);
