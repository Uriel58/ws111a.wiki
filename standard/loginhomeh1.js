import { Application } from "https://deno.land/x/oak/mod.ts";

const app = new Application();



function page(body) {
  return `<html>
  <head>
  
  
  </head>
  <body>
  ${body}
  <style>

  </style>
  <script>
  document.getElementById("iii").style.color = "blue";
  document.body.style.backgroundColor = "yello";
  
  
  </script>
  </body>
  </html>`
}

app.use((ctx) => {
  console.log('ctx.request.url=', ctx.request.url)
  let pathname = ctx.request.url.pathname
  if (pathname.startsWith("/login")) {
    ctx.response.body = page(`
    
    
    
       <form action="" method="post">
         <input type="text" name="user" value="" placeholder="User Name"/>
         <input type="password" name="password" value="" placeholder="Password"/>
         <p id = "iii"><a href="http://127.0.0.1:8005">login</a></p>
       </form>
    `)
  } else {
    ctx.response.body = page(`
      <h1 id = "iii">我的網站HOME</h1>


      <button id = "iii"><a href = "http://127.0.0.1:8005/login">login</a></button>
     
    `)
    
  }
  // searchParams.get('name')=${ctx.request.url.searchParams.get('name')}
});

console.log('start at : http://127.0.0.1:8003')
await app.listen({ port: 8003 });



///來自老師的oakApp.js修改