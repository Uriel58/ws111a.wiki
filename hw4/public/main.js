async function sqlRun() {
  let command = document.getElementById('command').value
  let rzjson = document.getElementById('resultJson')
  let r = await window.fetch(`/sqlcmd/${command}`)
  let obj = await r.json()
  rzjson.innerText = JSON.stringify(obj, null, 2)
  init()
}
async function init() {
  let rzjson = document.getElementById('iii')
  let dis = await window.fetch(`/sqlcmd/${"SELECT * FROM users"}`)
  let ddd = await dis.json()
  rzjson.innerText = JSON.stringify(ddd, null, 2)
  console.log(ddd)
}