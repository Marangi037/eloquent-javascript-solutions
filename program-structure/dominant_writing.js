const SCRIPTS = [
  {
    name: "Latin",
    ranges: [[65, 91], [97, 123], [192, 215], [216, 247], [248, 688]],
    direction: "ltr",
    year: -700,
    living: true,
    link: "https://en.wikipedia.org/wiki/Latin_script"
  },
  {
    name: "Arabic",
    ranges: [[1536, 1541], [1542, 1548], [1566, 1567], [1568, 1600], [1601, 1611]],
    direction: "rtl",
    year: 400,
    living: true,
    link: "https://en.wikipedia.org/wiki/Arabic_script"
  },
  {
    name: "Greek",
    ranges: [[880, 884], [885, 888], [890, 894], [900, 907], [910, 930]],
    direction: "ltr",
    year: -800,
    living: true,
    link: "https://en.wikipedia.org/wiki/Greek_alphabet"
  },
  {
    name: "Hiragana",
    ranges: [[12353, 12439], [12445, 12448], [110593, 110879]],
    direction: "ttb",
    year: 800,
    living: true,
    link: "https://en.wikipedia.org/wiki/Hiragana"
  },
  {
    name: "Hebrew",
    ranges: [[1425, 1480], [1488, 1515], [1520, 1525], [64285, 64311]],
    direction: "rtl",
    year: -100,
    living: true,
    link: "https://en.wikipedia.org/wiki/Hebrew_alphabet"
  },
  {
    name: "Runic",
    ranges: [[5792, 5867], [5870, 5881]],
    direction: "ltr",
    year: 150,
    living: false,
    link: "https://en.wikipedia.org/wiki/Runic_alphabets"
  }
];







function dominantDirection (text){
    function countBy(items, action) {
        let counts = [];
        for (let item of items){
            let direction = action(item);
            let known = counts.find((count) => count.direction === direction);
            if(!known){
                counts.push({ direction: direction, count: 1})
            }
            else{
                known.count++;
            }
        }
        return counts;
    }

    function characterScript(code){
        for(let script of SCRIPTS){
            if (script.ranges.some(([from, to]) => {
                return code >= from && code < to;
            })) {
                return script;
            }
        }
        return null;
    }
   let scripts = countBy(text, char => {
    let script = characterScript(char.codePointAt(0));
    return script ? script.direction : "none";
   }).filter(({direction}) => direction != "none")
   
   let maxDirection = scripts.reduce((a, b) => { 
        return a.count < b.count ? b : a; 
    })
    return maxDirection.direction;
   
}

console.log(dominantDirection("Hello!"));

console.log(dominantDirection("Hey, مساء الخير"));