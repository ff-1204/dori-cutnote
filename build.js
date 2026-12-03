// 아티팩트용 원본(워크북.html)을 깃허브 페이지용 index.html로 바꿔요.
// 쓰는 법: node build.js <원본 파일 경로>
const fs = require("fs");
const path = require("path");

const src = process.argv[2];
if (!src) throw new Error("원본 파일 경로를 적어 주세요: node build.js <워크북.html>");

let s = fs.readFileSync(src, "utf8");
s = s.replace(/<meta name="claude:viewport-fit-sides" content="cover">\r?\n/, "");

const i = s.indexOf('<div class="page">');
if (i < 0) throw new Error('본문 시작(<div class="page">)을 찾지 못했어요.');

const head = s
  .slice(0, i)
  .replace("*{box-sizing:border-box}", "*{box-sizing:border-box}\nhtml{color-scheme:light}\nbody{margin:0}\nimg{max-width:100%}");
const body = s.slice(i).trimEnd();

const out =
  '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n' +
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
  '<meta name="description" content="전체 스토리, 화풍, 캐릭터를 정해 스토리보드와 컷별 프롬프트를 만드는 AI 숏폼 애니메이션 제작 노트">\n' +
  '<meta property="og:type" content="website">\n' +
  '<meta property="og:title" content="도리 컷노트">\n' +
  '<meta property="og:description" content="이야기 한 줄을 컷으로, 컷을 AI 애니메이션 프롬프트로">\n' +
  '<meta property="og:url" content="https://ff-1204.github.io/dori-cutnote/">\n' +
  '<meta property="og:image" content="https://ff-1204.github.io/dori-cutnote/og.png">\n' +
  '<meta name="twitter:card" content="summary_large_image">\n' +
  head +
  "</head>\n<body>\n" +
  body +
  "\n</body>\n</html>\n";

fs.writeFileSync(path.join(__dirname, "index.html"), out);
console.log("index.html 만듦:", out.length, "글자");
