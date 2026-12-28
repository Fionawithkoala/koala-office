// "Play a piece": short excerpts of famous pieces, all long out of copyright, written out note by note.
// Each voice is [loudness, "notes"]. A note is pitch and length, such as E5:2 (length 1 if left out, "+" joins a chord, "." is a rest).
// `beat` is the length of 1 in seconds. To add a piece, copy an entry.
const PIECES=(()=>{
const x=(s,n)=>Array(n).fill(s).join(" "),A="A2 E3 A3 .:3",E="E2 E3 G#3 .:3",
 // Für Elise: the refrain, with its left hand
 eliseR="E5 D#5 E5 D#5 E5 B4 D5 C5 A4:2 . C4 E4 A4 B4:2 . E4 G#4 B4 C5:2 . E4 E5 D#5 E5 D#5 E5 B4 D5 C5 A4:2 . C4 E4 A4 B4:2 . E4 C5 B4",eliseL=`.:2 .:6 ${A} ${E} ${A} .:6 ${A} ${E}`,
 bridgeR="A4:2 . B4 C5 D5 E5:3 G4 F5 E5 D5:3 F4 E5 D5 C5:3 E4 D5 C5 B4:2 . E4 E5 . . E5 E6 . . D#5 E5:2 . D#5",bridgeL="A2 E3 A3 .:3 C3 G3 C4 .:3 G2 G3 B3 .:3 A2 E3 A3 .:3 E2 E3 E4 . . E4 E5 . . D#5 E5 . . D#5 E5",
 // Nocturne: a bass note and two chords on every beat
 low=s=>s.trim().split(/\s+/).map((n,i)=>n+":2").join(" "),
 noc34="Bb2 F3+D4 Bb3+D4+Ab4 B2 G3+F4 D4+F4+G4 C3 G3+Eb4 C4+Eb4+G4 A2 Gb3+Eb4 C4+Eb4+Gb4 Bb2 F3+Eb4 Bb3+Eb4+Ab4 Bb1 F3+D4 Bb3+Ab4 Eb2 G3+Eb4 Bb3+Eb4+G4",
 noc2="C3 G3+E4 C4+E4+Bb4 F2 F3+Db4 Bb3+Db4+E4 F2 F3+C4 Ab3+C4+F4",eb="G3+Eb4 Bb3+Eb4+G4",
 // Canon: one tune over eight bass notes, answered by itself a round later
 ground="D3:4 A2:4 B2:4 F#2:4 G2:4 D2:4 G2:4 A2:4",canon="F#5:4 E5:4 D5:4 C#5:4 B4:4 A4:4 B4:4 C#5:4 D5:4 C#5:4 B4:4 A4:4 G4:4 F#4:4 G4:4 E4:4 D4:2 F#4:2 A4:2 G4:2 F#4:2 D4:2 F#4:2 E4:2 D4:2 B3:2 D4:2 A4:2 G4:2 B4:2 A4:2 G4:2 F#4:2 D4:2 E4:2 C#5:2 D5:2 F#5:2 A5:2 A4:2 B4:2 G4:2 A4:2 F#4:2 D4:2 D5:2 D5:3 C#5",
 fast="A5:2 F#5 G5 A5:2 F#5 G5 A5 A4 B4 C#5 D5 E5 F#5 G5 F#5:2 D5 E5 F#5:2 F#4 G4 A4 B4 A4 G4 A4 F#4 G4 A4 G4:2 B4 A4 G4:2 F#4 E4 F#4 E4 D4 E4 F#4 G4 A4 B4 G4:2 B4 A4 B4:2 C#5 D5 A4 B4 C#5 D5 E5 F#5 G5 A5",
 moon="G#3 C#4 E4";
return[
{en:["Für Elise","Beethoven"],zh:["致爱丽丝","贝多芬"],beat:.205,voices:[[.5,`${eliseR} A4:4 ${eliseR} ${bridgeR} ${eliseR} A4:6`],[.27,`${eliseL} A2 E3 A3 . ${eliseL} ${bridgeL} .:3 .:6 ${A} ${E} ${A} .:6 ${A} ${E} A2+E3+A3:6`]]},
{en:["Clair de Lune","Debussy"],zh:["月光","德彪西"],beat:.47,voices:[
 [.40,". F4+Ab4 F5+Ab5:4 Db5+F5:4 C5+Eb5 Db5+F5 C5+Eb5:7 Bb4+Db5 C5+Eb5 Db5:1.5 F5:3 Db5:2.5 Ab4+C5 Bb4+Db5 Ab4+C5:7 Bb4 C5 Bb4 Eb5 Bb4 Ab4 Bb4 Ab4:2 Gb4 Ab4 Gb4:3 F4:4 F4 Gb4 F4 Bb4 F4 Eb4 F4 Eb4:2 Db4 Eb4 Db4:3 C4:3 .:3 F5+Ab5:3 Db5+F5:4 Eb5 F5 Eb5:7 Db4+Db5 Eb4+Eb5 Ab4+Db5+Ab5:3 F4+Db5+F5:4 Eb5 F5 Eb5:3 Db5:4 Db4+Db5 Eb4+Eb5 Bb4+Bb5:1.5 Ab4+Ab5:3 F4+F5:2.5 Eb5 F5 Eb5:1.5 Db5:3 Bb4:1.5 .:2 F5+Ab5:4 Db5+F5:6"],
 [.22,". F4+Ab4:8 Gb4+A4:9 F4+Ab4:9 Eb4+Gb4:9 Db4+Eb4+Gb4:6 C4+Eb4+Gb4:3 Bb3+Db4+Eb4:6 A3+C4+Eb4:3 Ab3+Bb3+Db4:6 Gb3:3 F3+Ab3+Bb3:6 Eb3+Gb3:1.5 Ab2:1.5 Db2+Ab2 F3+Ab3 F4+Ab4:7 Gb2+Db3 Db3+Gb3+Bb3+Db4+Gb4+Bb4:8 F2+Db3 F3+Ab3+Ab4:2 Db4+F4:3 Ab3+Db4:3 Gb2+Db3 Db3+Gb3+Bb3+Db4+Gb4+Bb4:8 Ab2 F3+B3+Ab4:2 B3+Db4+F4:6 Bb2 F3+Bb3+Eb4+F4:3.5 Db4:4.5 Db2+Ab2 F3+Ab3 F4+Ab4:10"]]},
{en:["Moonlight Sonata","Beethoven"],zh:["月光奏鸣曲","贝多芬"],beat:.37,voices:[
 [.21,`${x(moon,8)} ${x("A3 C#4 E4",2)} ${x("A3 D4 F#4",2)} G#3 C4 F#4 ${moon} G#3 C#4 D#4 F#3 C4 D#4 E3 G#3 C#4 ${x(moon,3)} ${x("G#3 D#4 F#4",4)} ${x(moon,2)} ${x("A3 C#4 F#4",2)} ${x("G#3 B3 E4",2)} ${x("A3 B3 D#4",2)} ${x("G#3 B3 E4",4)} ${x(moon,4)} C#4+E4+G#4:12`],
 [.30,"C#2+C#3:12 B1+B2:12 A1+A2:6 F#1+F#2:6 G#1+G#2:6 G#1+G#2:6 C#2+G#2+C#3:12 C2+G#2+C3:12 C#2+C#3:6 F#1+F#2:6 B1+B2:12 E2+E3:12 C#2+C#3:12 C#2+G#2+C#3:12"],
 [.46,".:48 .:9 G#4:2.25 G#4:.75 G#4:9 G#4:2.25 G#4:.75 G#4:6 A4:6 G#4:6 F#4:3 B4:3 E4:12"]]},
{en:["Nocturne in E-flat","Chopin"],zh:["降E大调夜曲","肖邦"],beat:.265,voices:[
 [.50,"Bb4:2 G5:8 F5:2 G5:2 F5:6 Eb5:4 Bb4:2 G5:4 C5:2 C6:4 G5:2 Bb5:6 Ab5:4 G5:2 F5:6 G5:4 D5:2 Eb5:6 C5:6 Bb4:2 D6:2 C6:2 Bb5 Ab5 G5 Ab5 C5 D5 Eb5:10 Bb4:2 G5:6 F5 G5 F5 E5 F5 G5 F5:2 Eb5:5 F5 Eb5 D5 Eb5 F5 G5 B4 C5 Db5 C5 F5 E5 Ab5 G5 Db6 C6 G5 Bb5:6 Ab5:4 G5:2 F5:.75 G5:.75 F5:.75 G5:.75 F5:.75 E5:.75 F5:1.5 G5:4 D5:2 Eb5:6 C5:6 Bb4:2 D6:2 C6:2 Bb5 Ab5 G5 Ab5 C5 D5 Eb5:12"],
 [.21,".:2 "+low(`Eb2 ${eb} Eb3 Ab3+D4 B3+D4+Ab4 Eb2 ${eb} D2 ${eb} C2 G3+E4 Bb3+E4+G4 ${noc2} ${noc34} Eb3 ${eb} Eb3 ${eb} Eb3 Ab3+D4 B3+D4+Ab4 Eb3 ${eb} D3 ${eb} C3 G3+E4 Bb3+E4+G4 ${noc2} ${noc34}`)+" Eb2+Bb2+G3+Eb4:12"]]},
{en:["Canon in D","Pachelbel"],zh:["D大调卡农","帕赫贝尔"],beat:.205,voices:[
 [.34,x(ground,7)+" D2+D3:16"],[.46,`.:32 ${canon} ${fast} D5+F#5:16`],[.27,`.:96 ${canon} F#4:16`],
 [.12,x(". F#3 A3 D4 . C#3 E3 A3 . D3 F#3 B3 . C#3 F#3 A3 . B2 D3 G3 . A2 D3 F#3 . B2 D3 G3 . C#3 E3 A3",7)+" A3+D4:16"]]},
{en:["Gymnopédie No. 1","Satie"],zh:["吉姆诺佩蒂第一号","萨蒂"],beat:.82,voices:[
 [.46,".:12 . F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 F#4:12 . F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 C#5:3 F#5:3 E4:9 A4 B4 C5 E5 D5 B4 D5 C5 B4 D5:5 D5 E5 F5 G5 A5 C5 D5 E5 D5 B4 D5:5 D5 G5:3 F#5:3 B4 A4 B4 C#5 D5 E5 C#5 D5 E5 F#4:3 C4+E4+A4+C5:3 D4+F#4+A4+D5:3"],
 [.30,x("G2:3 D2:3",8)+" F#2:3 B1:3 E2:3 E2:3 D2:3 A1:3 "+x("D2:3",9)+" E2:3 F#2:3 B1:3 E2:3 E2:3 E2:3 A1+G3:3 D2+A2+D3:3"],
 [.19,x(". B3+D4+F#4:2 . A3+C#4+F#4:2",8)+" . A3+C#4+F#4:2 . B3+D4+F#4:2 . G3+B3:2 . B3+D4+G4:2 . F3+A3+D4:2 . A3+C4+E4:2 . G3+B3+E4:2 . D3+G3+B3+E4:2 . C3+E3+A3+D4:2 . C3+F#3+A3+D4:2 . A3+C4+F4:2 . A3+C4+E4:2 . D3+G3+B3+E4:2 . C3+E3+A3+D4:2 . C3+F#3+A3+D4:2 . B3+E4+G4:2 . A3+C#4+F#4:2 . B3+D4+F#4:2 . C#4+E4+A4:2 . A3+C#4+F#4+A4:2 . A3+D4 B3+D4+G4"]]}];
})();
// Turns a piece into [seconds, MIDI note, loudness], in order
function score(p){const S={C:0,D:2,E:4,F:5,G:7,A:9,B:11},all=[];let end=0;for(const[v,s]of p.voices){let t=0;for(const w of s.trim().split(/\s+/)){const[n,l="1"]=w.split(":");if(n[0]!==".")n.split("+").forEach((k,i)=>{const m=/^([A-G])([#b]?)(\d)$/.exec(k);if(!m)throw Error(k);all.push([t*p.beat+i*.012,S[m[1]]+(m[2]==="#"?1:m[2]?-1:0)+12*(+m[3]+1),v])});t+=+l}p.len=[...(p.len||[]),t];end=Math.max(end,t*p.beat)}return{notes:all.sort((a,b)=>a[0]-b[0]),end}}
