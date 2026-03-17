// LVM Obfuscator Engine
function obfuscateLua(code, options = {}) {
  const junkLines = [];
  for (let i = 0; i < (options.junk || 3000); i++) {
    junkLines.push(`local _=math.sin(${i})*math.cos(${i});if _==_ then end`);
  }
  const key = Math.floor(Math.random() * 0xFF) + 1;
  const xorStr = (s) => Array.from(s).map(c => c.charCodeAt(0) ^ key).join(',');
  const splitStr = (s) => `'${s.match(/.{1,4}/g).join(`'..char(`)+`')`;
  // Simple code wrap to bc stub
  const bcData = `[[${xorStr(code.replace(/'/g, "\\'"))}]]`;
  const opcodes = { exec: 0xAF + Math.random()*10|0, mov: 0x22 + Math.random()*10|0 /* dynamic */ };
  const vmCode = `
local bc=${bcData};local regs={};local pc=1;local k=${key};
for i=1,${junkLines.length}do ${junkLines.join(';')} end;
local function deser()for i,v in ipairs(bc)do bc[i]=v^k end end;
if debug.getinfo(string.char).what~='C'then while 1 do end end;deser();
-- Exec
loadstring(string.char(table.unpack(bc)))();
  `;
  return vmCode.replace(/\\n/g, '').replace(/ /g, '');
}
module.exports = {obfuscateLua};
