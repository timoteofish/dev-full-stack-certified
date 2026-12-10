export const STUDY_DATA = {
  "generatedAt": "2026-12-10T01:43:02.643Z",
  "total": 81,
  "tracks": [
    "Front-End Development Libraries",
    "Python",
    "Ruby"
  ],
  "activities": [
    {
      "title": "Implement A Value",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 165,
      "modified": "2026-12-09T20:15:30-03:00",
      "code": "function destroyer(arr, ...values) {\n  return arr.filter(item => !values.includes(item));\n}\n\nconsole.log(destroyer([1, 2, 3, 1, 2, 3], 2, 3)); // Output: [1, 1] ",
      "path": "Front-End Development Libraries/JavaScript/implement-a-value.js",
      "files": [
        {
          "name": "implement-a-value.js",
          "language": "javascript",
          "code": "function destroyer(arr, ...values) {\n  return arr.filter(item => !values.includes(item));\n}\n\nconsole.log(destroyer([1, 2, 3, 1, 2, 3], 2, 3)); // Output: [1, 1] "
        }
      ]
    },
    {
      "title": "Build A Symmetric Difference",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 299,
      "modified": "2026-12-07T21:12:55-03:00",
      "code": "function diffArray(arr1, arr2) {\n  const firstDifference = arr1.filter(item => !arr2.includes(item));\n  const secondDifference = arr2.filter(item => !arr1.includes(item));\n\n  return firstDifference.concat(secondDifference);\n}\n\nconsole.log(diffArray([1, 2, 3], [2, 3, 4])); // Output: [1, 4]  ",
      "path": "Front-End Development Libraries/JavaScript/build-a-symmetric-difference.js",
      "files": [
        {
          "name": "build-a-symmetric-difference.js",
          "language": "javascript",
          "code": "function diffArray(arr1, arr2) {\n  const firstDifference = arr1.filter(item => !arr2.includes(item));\n  const secondDifference = arr2.filter(item => !arr1.includes(item));\n\n  return firstDifference.concat(secondDifference);\n}\n\nconsole.log(diffArray([1, 2, 3], [2, 3, 4])); // Output: [1, 4]  "
        }
      ]
    },
    {
      "title": "Implement A Sorted",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 177,
      "modified": "2026-12-04T17:01:44-03:00",
      "code": "function getIndexToIns(arr, num) {\n  arr.sort((a, b) => a - b);\n\n  const index = arr.findIndex((element) => element >= num);\n\n  return index === -1 ? arr.length : index;\n}",
      "path": "Front-End Development Libraries/JavaScript/implement-a-sorted.js",
      "files": [
        {
          "name": "implement-a-sorted.js",
          "language": "javascript",
          "code": "function getIndexToIns(arr, num) {\n  arr.sort((a, b) => a - b);\n\n  const index = arr.findIndex((element) => element >= num);\n\n  return index === -1 ? arr.length : index;\n}"
        }
      ]
    },
    {
      "title": "Hash",
      "track": "Ruby",
      "subcategory": "",
      "stack": "Ruby",
      "language": "ruby",
      "size": 321,
      "modified": "2026-12-03T20:17:03-03:00",
      "code": "hash1 = { \"a\" => 100, \"b\" => 200 }\nhash2 = { \"b\" => 254, \"c\" => 300 }\nhash1.merge(hash2)      #=> { \"a\" => 100, \"b\" => 254, \"c\" => 300 }\n\nputs hash1.merge(hash2)      #=> { \"a\" => 100, \"b\" => 254, \"c\" => 300 }\n\nif hash1 == hash2\n  puts \"hash1 and hash2 are equal\"\nelse\n  puts \"hash1 and hash2 are not equal\"\nend",
      "path": "Ruby/hash.rb",
      "files": [
        {
          "name": "hash.rb",
          "language": "ruby",
          "code": "hash1 = { \"a\" => 100, \"b\" => 200 }\nhash2 = { \"b\" => 254, \"c\" => 300 }\nhash1.merge(hash2)      #=> { \"a\" => 100, \"b\" => 254, \"c\" => 300 }\n\nputs hash1.merge(hash2)      #=> { \"a\" => 100, \"b\" => 254, \"c\" => 300 }\n\nif hash1 == hash2\n  puts \"hash1 and hash2 are equal\"\nelse\n  puts \"hash1 and hash2 are not equal\"\nend"
        }
      ]
    },
    {
      "title": "Build A Book Organizer",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 765,
      "modified": "2026-12-01T22:32:41-03:00",
      "code": "\nfunction sortByYear(book1, book2) {\n  if (book1.releaseYear < book2.releaseYear) {\n    return -1;\n  } else if (book1.releaseYear > book2.releaseYear) {\n    return 1;\n  } else {\n    return 0;\n  }\n}\n\nconst books = [\n  {\n    title: \"Atomic Habits\",\n    authorName: \"James Clear\",\n    releaseYear: 2018\n  },\n  {\n    title: \"The Psychology of Money\",\n    authorName: \"Morgan Housel\",\n    releaseYear: 2020\n  },\n  {\n    title: \"Rich Dad Poor Dad\",\n    authorName: \"Robert Kiyosaki\",\n    releaseYear: 1997\n  },\n  {\n    title: \"Deep Work\",\n    authorName: \"Cal Newport\",\n    releaseYear: 2016\n  }\n];\n\nconst filteredBooks = books.filter(book => book.releaseYear <= 2018);\n\nfilteredBooks.sort(sortByYear);\n\nconsole.log(filteredBooks);\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-book-organizer.js",
      "files": [
        {
          "name": "build-a-book-organizer.js",
          "language": "javascript",
          "code": "\nfunction sortByYear(book1, book2) {\n  if (book1.releaseYear < book2.releaseYear) {\n    return -1;\n  } else if (book1.releaseYear > book2.releaseYear) {\n    return 1;\n  } else {\n    return 0;\n  }\n}\n\nconst books = [\n  {\n    title: \"Atomic Habits\",\n    authorName: \"James Clear\",\n    releaseYear: 2018\n  },\n  {\n    title: \"The Psychology of Money\",\n    authorName: \"Morgan Housel\",\n    releaseYear: 2020\n  },\n  {\n    title: \"Rich Dad Poor Dad\",\n    authorName: \"Robert Kiyosaki\",\n    releaseYear: 1997\n  },\n  {\n    title: \"Deep Work\",\n    authorName: \"Cal Newport\",\n    releaseYear: 2016\n  }\n];\n\nconst filteredBooks = books.filter(book => book.releaseYear <= 2018);\n\nfilteredBooks.sort(sortByYear);\n\nconsole.log(filteredBooks);\n"
        }
      ]
    },
    {
      "title": "Arrays",
      "track": "Ruby",
      "subcategory": "",
      "stack": "Ruby",
      "language": "ruby",
      "size": 1245,
      "modified": "2026-11-26T21:22:04-03:00",
      "code": "num_array = [1, 2, 3, 4, 5]\nstr_array = [\"This\", \"is\", \"a\", \"small\", \"array\"]\n\nputs num_array[0]  # => 1\nputs str_array[2]  # => \"a\"\nputs num_array.length  # => 5\n\nArray.new               #=> []\nArray.new(3)            #=> [nil, nil, nil]\nArray.new(3, 7)         #=> [7, 7, 7]\nArray.new(3, true)      #=> [true, true, true]\n\nputs num_array.first  # => 1\nputs num_array.last   # => 5\n\nstr_array = [\"This\", \"is\", \"a\", \"small\", \"array\"]\n\nstr_array[0]            #=> \"This\"\nstr_array[1]            #=> \"is\"\nstr_array[4]            #=> \"array\"\nstr_array[-1]           #=> \"array\"\nstr_array[-2]           #=> \"small\"\n\nstr_array = [\"This\", \"is\", \"a\", \"small\", \"array\"]\n\nstr_array.first         #=> \"This\"\nstr_array.first(2)      #=> [\"This\", \"is\"]\nstr_array.last(2)       #=> [\"small\", \"array\"]\n\nnum_array = [1, 2]\n\nnum_array.push(3, 4)      #=> [1, 2, 3, 4]\nnum_array << 5            #=> [1, 2, 3, 4, 5]\nnum_array.pop             #=> 5\nnum_array                 #=> [1, 2, 3, 4]\n\nnum_array = [1, 2, 3, 4, 5, 6]\n\nnum_array.pop(3)          #=> [4, 5, 6]\nnum_array.shift(2)        #=> [1, 2]\nnum_array                 #=> [3]\n\nmy_hash = Hash.new\nmy_hash               #=> {}\n\nhash = { 9 => \"nine\", :six => 6 }",
      "path": "Ruby/arrays.rb",
      "files": [
        {
          "name": "arrays.rb",
          "language": "ruby",
          "code": "num_array = [1, 2, 3, 4, 5]\nstr_array = [\"This\", \"is\", \"a\", \"small\", \"array\"]\n\nputs num_array[0]  # => 1\nputs str_array[2]  # => \"a\"\nputs num_array.length  # => 5\n\nArray.new               #=> []\nArray.new(3)            #=> [nil, nil, nil]\nArray.new(3, 7)         #=> [7, 7, 7]\nArray.new(3, true)      #=> [true, true, true]\n\nputs num_array.first  # => 1\nputs num_array.last   # => 5\n\nstr_array = [\"This\", \"is\", \"a\", \"small\", \"array\"]\n\nstr_array[0]            #=> \"This\"\nstr_array[1]            #=> \"is\"\nstr_array[4]            #=> \"array\"\nstr_array[-1]           #=> \"array\"\nstr_array[-2]           #=> \"small\"\n\nstr_array = [\"This\", \"is\", \"a\", \"small\", \"array\"]\n\nstr_array.first         #=> \"This\"\nstr_array.first(2)      #=> [\"This\", \"is\"]\nstr_array.last(2)       #=> [\"small\", \"array\"]\n\nnum_array = [1, 2]\n\nnum_array.push(3, 4)      #=> [1, 2, 3, 4]\nnum_array << 5            #=> [1, 2, 3, 4, 5]\nnum_array.pop             #=> 5\nnum_array                 #=> [1, 2, 3, 4]\n\nnum_array = [1, 2, 3, 4, 5, 6]\n\nnum_array.pop(3)          #=> [4, 5, 6]\nnum_array.shift(2)        #=> [1, 2]\nnum_array                 #=> [3]\n\nmy_hash = Hash.new\nmy_hash               #=> {}\n\nhash = { 9 => \"nine\", :six => 6 }"
        }
      ]
    },
    {
      "title": "Loops",
      "track": "Ruby",
      "subcategory": "",
      "stack": "Ruby",
      "language": "ruby",
      "size": 461,
      "modified": "2026-11-26T21:22:04-03:00",
      "code": "i = 0\nuntil i >= 10 do\n puts \"i is #{i}\"\n i += 1\nend\n\nuntil gets.chomp == \"yes\" do\n  puts \"Do you like Pizza?\"\nend\n\n(1..5)      \n(1...5)     \n\n('a'..'d') \n\nfor i in 0..5\n  puts \"#{i} zombies incoming!\"\nend\n\n5.times do\n  puts \"Hello, world!\"\nend\n\n5.times do |number|\n  puts \"Alternative fact number #{number}\"\nend\n\n5.upto(10) { |num| print \"#{num} \" }     #=> 5 6 7 8 9 10\n\n10.downto(5) { |num| print \"#{num} \" }   #=> 10 9 8 7 6 5\n",
      "path": "Ruby/loops.rb",
      "files": [
        {
          "name": "loops.rb",
          "language": "ruby",
          "code": "i = 0\nuntil i >= 10 do\n puts \"i is #{i}\"\n i += 1\nend\n\nuntil gets.chomp == \"yes\" do\n  puts \"Do you like Pizza?\"\nend\n\n(1..5)      \n(1...5)     \n\n('a'..'d') \n\nfor i in 0..5\n  puts \"#{i} zombies incoming!\"\nend\n\n5.times do\n  puts \"Hello, world!\"\nend\n\n5.times do |number|\n  puts \"Alternative fact number #{number}\"\nend\n\n5.upto(10) { |num| print \"#{num} \" }     #=> 5 6 7 8 9 10\n\n10.downto(5) { |num| print \"#{num} \" }   #=> 10 9 8 7 6 5\n"
        }
      ]
    },
    {
      "title": "Build A Library Manager",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 2578,
      "modified": "2026-11-23T09:46:41-03:00",
      "code": "const library = [\n  {\n    title: 'Your Next Five Moves: Master the Art of Business Strategy',\n    author: 'Patrick Bet-David and Greg Dinkin',\n    about: 'A book on how to plan ahead',\n    pages: 320,\n  },\n  {\n    title: 'Atomic Habits',\n    author: 'James Clear',\n    about: 'A practical book about discarding bad habits and building good ones',\n    pages: 320,\n  },\n  {\n    title: 'Choose Your Enemies Wisely: Business Planning for the Audacious Few',\n    author: 'Patrick Bet-David',\n    about:\n      \"A book that emphasizes the importance of identifying and understanding one's adversaries to succeed in the business world\",\n    pages: 304,\n  },\n  {\n    title: 'The Embedded Entrepreneur',\n    author: 'Arvid Kahl',\n    about: 'A book focusing on how to build an audience-driven business',\n    pages: 308,\n  },\n  {\n    title: 'How to Be a Coffee Bean: 111 Life-Changing Ways to Create Positive Change',\n    author: 'Jon Gordon',\n    about: 'A book about effective ways to lead a coffee bean lifestyle',\n    pages: 256,\n  },\n  {\n    title: 'The Creative Mindset: Mastering the Six Skills That Empower Innovation',\n    author: 'Jeff DeGraff and Staney DeGraff',\n    about: 'A book on how to develop creativity and  innovation skills',\n    pages: 168,\n  },\n  {\n    title: 'Rich Dad Poor Dad',\n    author: 'Robert Kiyosaki and Sharon Lechter',\n    about: 'A book about financial literacy, financial independence, and building wealth. ',\n    pages: 336,\n  },\n  {\n    title: 'Zero to Sold',\n    author: 'Arvid Kahl',\n    about: 'A book on how to bootstrap a business',\n    pages: 500,\n  },\n];\n\nconsole.log(\"Books in the Library:\\n\");\n\nfunction getBookInformation(catalog) {\n  return catalog.map(book => `${book.title} by ${book.author}`).join(\"\\n\");\n}\n\nconsole.log(getBookInformation(library));\n\nconsole.log(\"\\nList of book summaries:\\n\");\n\nfunction getBookSummaries(catalog) {\n  return catalog.map((book) => book.about).join(\"\\n\");\n}\n\nconsole.log(getBookSummaries(library));\n\nconsole.log(\"\\nList of books by Arvid Kahl:\\n\");\n\nfunction getBooksByAuthor(catalog, author) {\n  return catalog.filter((book) => book.author === author);\n}\n\nconsole.log(getBooksByAuthor(library, \"Arvid Kahl\"));\n\nconsole.log(\"\\nList of books by James Clear:\\n\");\nconsole.log(getBooksByAuthor(library, \"James Clear\"));\n\nconsole.log(\"\\nTotal number of pages for all library books:\\n\");\n\nfunction getTotalPages(books) {\n  return books.reduce((total, book) => total + book.pages, 0);\n}\n\nconsole.log(getTotalPages(library));",
      "path": "Front-End Development Libraries/JavaScript/build-a-library-manager.js",
      "files": [
        {
          "name": "build-a-library-manager.js",
          "language": "javascript",
          "code": "const library = [\n  {\n    title: 'Your Next Five Moves: Master the Art of Business Strategy',\n    author: 'Patrick Bet-David and Greg Dinkin',\n    about: 'A book on how to plan ahead',\n    pages: 320,\n  },\n  {\n    title: 'Atomic Habits',\n    author: 'James Clear',\n    about: 'A practical book about discarding bad habits and building good ones',\n    pages: 320,\n  },\n  {\n    title: 'Choose Your Enemies Wisely: Business Planning for the Audacious Few',\n    author: 'Patrick Bet-David',\n    about:\n      \"A book that emphasizes the importance of identifying and understanding one's adversaries to succeed in the business world\",\n    pages: 304,\n  },\n  {\n    title: 'The Embedded Entrepreneur',\n    author: 'Arvid Kahl',\n    about: 'A book focusing on how to build an audience-driven business',\n    pages: 308,\n  },\n  {\n    title: 'How to Be a Coffee Bean: 111 Life-Changing Ways to Create Positive Change',\n    author: 'Jon Gordon',\n    about: 'A book about effective ways to lead a coffee bean lifestyle',\n    pages: 256,\n  },\n  {\n    title: 'The Creative Mindset: Mastering the Six Skills That Empower Innovation',\n    author: 'Jeff DeGraff and Staney DeGraff',\n    about: 'A book on how to develop creativity and  innovation skills',\n    pages: 168,\n  },\n  {\n    title: 'Rich Dad Poor Dad',\n    author: 'Robert Kiyosaki and Sharon Lechter',\n    about: 'A book about financial literacy, financial independence, and building wealth. ',\n    pages: 336,\n  },\n  {\n    title: 'Zero to Sold',\n    author: 'Arvid Kahl',\n    about: 'A book on how to bootstrap a business',\n    pages: 500,\n  },\n];\n\nconsole.log(\"Books in the Library:\\n\");\n\nfunction getBookInformation(catalog) {\n  return catalog.map(book => `${book.title} by ${book.author}`).join(\"\\n\");\n}\n\nconsole.log(getBookInformation(library));\n\nconsole.log(\"\\nList of book summaries:\\n\");\n\nfunction getBookSummaries(catalog) {\n  return catalog.map((book) => book.about).join(\"\\n\");\n}\n\nconsole.log(getBookSummaries(library));\n\nconsole.log(\"\\nList of books by Arvid Kahl:\\n\");\n\nfunction getBooksByAuthor(catalog, author) {\n  return catalog.filter((book) => book.author === author);\n}\n\nconsole.log(getBooksByAuthor(library, \"Arvid Kahl\"));\n\nconsole.log(\"\\nList of books by James Clear:\\n\");\nconsole.log(getBooksByAuthor(library, \"James Clear\"));\n\nconsole.log(\"\\nTotal number of pages for all library books:\\n\");\n\nfunction getTotalPages(books) {\n  return books.reduce((total, book) => total + book.pages, 0);\n}\n\nconsole.log(getTotalPages(library));"
        }
      ]
    },
    {
      "title": "Build A Tic Tac Toe Game",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 3271,
      "modified": "2026-11-18T11:41:39-03:00",
      "code": "const { useState } = React;\n\nexport function Board() {\n  const [squares, setSquares] = useState(Array(9).fill(null));\n  const [xIsNext, setXIsNext] = useState(true);\n  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  const winningLine = lines.find(([a,b,c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c]);\n  const winner = winningLine ? squares[winningLine[0]] : null;\n  const draw = !winner && squares.every(Boolean);\n  function play(index) {\n    if (squares[index] || winner || draw) return;\n    const next = [...squares];\n    next[index] = xIsNext ? \"X\" : \"O\";\n    setSquares(next);\n    setXIsNext(!xIsNext);\n  }\n  function reset() {\n    setSquares(Array(9).fill(null));\n    setXIsNext(true);\n  }\n  return (\n    <main className=\"game\">\n      <style>{`\n        * { box-sizing: border-box; }\n        body { margin: 0; min-height: 100vh; padding: 24px 16px; display: grid; place-items: center; background: #111419; color: #f0f2f8; font-family: system-ui, sans-serif; }\n        .game { width: 100%; max-width: 400px; text-align: center; }\n        .eyebrow { font-size: 11px; letter-spacing: 4px; color: #b3a1f8; font-weight: 700; }\n        h1 { font-size: clamp(28px, 7vw, 42px); letter-spacing: -2px; margin: 12px 0; }\n        .subtitle { color: #a6adbd; font-size: 14px; }\n        .status { margin: 28px 0 20px; padding: 12px; border: 1px solid #393c4b; border-radius: 12px; font-weight: 600; background: #1d212a; }\n        .board { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); gap: 10px; }\n        .square { width: 100%; aspect-ratio: 1; border: 1px solid #363b48; border-radius: 16px; background: #202630; color: #b9a6ff; font: 700 clamp(32px, 10vw, 56px) system-ui, sans-serif; cursor: pointer; }\n        .square:hover { background: #2d3442; }\n        .square[data-player=\"O\"] { color: #8de3ca; }\n        .square.winning { background: #353052; border-color: #b9a6ff; }\n        button:focus-visible { outline: 3px solid #f7d88b; outline-offset: 3px; }\n        #reset { margin-top: 24px; width: 100%; padding: 15px; border: 0; border-radius: 12px; background: #c0adff; color: #201936; font: 700 15px system-ui, sans-serif; cursor: pointer; }\n        #reset:hover { background: #d5c9ff; }\n        .footer { color: #838d9f; font-size: 12px; margin-top: 20px; }\n      `}</style>\n      <div className=\"eyebrow\">THE CLASSIC DUEL</div>\n      <h1>Tic-Tac-Toe</h1>\n      <p className=\"subtitle\">Two players. Three in a row. Your move.</p>\n      <p className=\"status\" role=\"status\" aria-live=\"polite\">{winner ? \"Winner: \" + winner : draw ? \"Draw!\" : \"Next player: \" + (xIsNext ? \"X\" : \"O\")}</p>\n      <div className=\"board\">\n        {squares.map((value, index) => (\n          <button key={index} type=\"button\" className={\"square\" + (winningLine?.includes(index) ? \" winning\" : \"\")} data-player={value || \"\"} aria-label={\"Square \" + (index + 1) + (value ? \": \" + value : \": empty\")} onClick={() => play(index)}>{value}</button>\n        ))}\n      </div>\n      <button id=\"reset\" type=\"button\" onClick={reset}>Restart game</button>\n      <p className=\"footer\">X starts · Take turns · Make your line</p>\n    </main>\n  );\n}",
      "path": "Front-End Development Libraries/React/build-a-tic-tac-toe-game.jsx",
      "files": [
        {
          "name": "build-a-tic-tac-toe-game.jsx",
          "language": "jsx",
          "code": "const { useState } = React;\n\nexport function Board() {\n  const [squares, setSquares] = useState(Array(9).fill(null));\n  const [xIsNext, setXIsNext] = useState(true);\n  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  const winningLine = lines.find(([a,b,c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c]);\n  const winner = winningLine ? squares[winningLine[0]] : null;\n  const draw = !winner && squares.every(Boolean);\n  function play(index) {\n    if (squares[index] || winner || draw) return;\n    const next = [...squares];\n    next[index] = xIsNext ? \"X\" : \"O\";\n    setSquares(next);\n    setXIsNext(!xIsNext);\n  }\n  function reset() {\n    setSquares(Array(9).fill(null));\n    setXIsNext(true);\n  }\n  return (\n    <main className=\"game\">\n      <style>{`\n        * { box-sizing: border-box; }\n        body { margin: 0; min-height: 100vh; padding: 24px 16px; display: grid; place-items: center; background: #111419; color: #f0f2f8; font-family: system-ui, sans-serif; }\n        .game { width: 100%; max-width: 400px; text-align: center; }\n        .eyebrow { font-size: 11px; letter-spacing: 4px; color: #b3a1f8; font-weight: 700; }\n        h1 { font-size: clamp(28px, 7vw, 42px); letter-spacing: -2px; margin: 12px 0; }\n        .subtitle { color: #a6adbd; font-size: 14px; }\n        .status { margin: 28px 0 20px; padding: 12px; border: 1px solid #393c4b; border-radius: 12px; font-weight: 600; background: #1d212a; }\n        .board { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(3, 1fr); gap: 10px; }\n        .square { width: 100%; aspect-ratio: 1; border: 1px solid #363b48; border-radius: 16px; background: #202630; color: #b9a6ff; font: 700 clamp(32px, 10vw, 56px) system-ui, sans-serif; cursor: pointer; }\n        .square:hover { background: #2d3442; }\n        .square[data-player=\"O\"] { color: #8de3ca; }\n        .square.winning { background: #353052; border-color: #b9a6ff; }\n        button:focus-visible { outline: 3px solid #f7d88b; outline-offset: 3px; }\n        #reset { margin-top: 24px; width: 100%; padding: 15px; border: 0; border-radius: 12px; background: #c0adff; color: #201936; font: 700 15px system-ui, sans-serif; cursor: pointer; }\n        #reset:hover { background: #d5c9ff; }\n        .footer { color: #838d9f; font-size: 12px; margin-top: 20px; }\n      `}</style>\n      <div className=\"eyebrow\">THE CLASSIC DUEL</div>\n      <h1>Tic-Tac-Toe</h1>\n      <p className=\"subtitle\">Two players. Three in a row. Your move.</p>\n      <p className=\"status\" role=\"status\" aria-live=\"polite\">{winner ? \"Winner: \" + winner : draw ? \"Draw!\" : \"Next player: \" + (xIsNext ? \"X\" : \"O\")}</p>\n      <div className=\"board\">\n        {squares.map((value, index) => (\n          <button key={index} type=\"button\" className={\"square\" + (winningLine?.includes(index) ? \" winning\" : \"\")} data-player={value || \"\"} aria-label={\"Square \" + (index + 1) + (value ? \": \" + value : \": empty\")} onClick={() => play(index)}>{value}</button>\n        ))}\n      </div>\n      <button id=\"reset\" type=\"button\" onClick={reset}>Restart game</button>\n      <p className=\"footer\">X starts · Take turns · Make your line</p>\n    </main>\n  );\n}"
        }
      ]
    },
    {
      "title": "Build A Caesar Cipher",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 817,
      "modified": "2026-11-18T11:41:39-03:00",
      "code": "def caesar(text, shift, encrypt=True):\n    if not isinstance(shift, int) or isinstance(shift, bool):\n        return 'Shift must be an integer value.'\n\n    if shift < 1 or shift > 25:\n        return 'Shift must be an integer between 1 and 25.'\n\n    if not encrypt:\n        shift = -shift\n\n    alphabet = 'abcdefghijklmnopqrstuvwxyz'\n    shifted_alphabet = alphabet[shift:] + alphabet[:shift]\n    translation_table = str.maketrans(alphabet + alphabet.upper(), shifted_alphabet + shifted_alphabet.upper())\n    return text.translate(translation_table)\n\ndef encrypt(text, shift):\n    return caesar(text, shift)\n\ndef decrypt(text, shift):\n    return caesar(text, shift, False)\n\nencrypted_text = 'Pbhentr vf sbhaq va hayvxryl cynprf.'\ndecrypted_text = decrypt(encrypted_text, 13)\nprint(decrypted_text)",
      "path": "Python/build-a-caesar-cipher.py",
      "files": [
        {
          "name": "build-a-caesar-cipher.py",
          "language": "python",
          "code": "def caesar(text, shift, encrypt=True):\n    if not isinstance(shift, int) or isinstance(shift, bool):\n        return 'Shift must be an integer value.'\n\n    if shift < 1 or shift > 25:\n        return 'Shift must be an integer between 1 and 25.'\n\n    if not encrypt:\n        shift = -shift\n\n    alphabet = 'abcdefghijklmnopqrstuvwxyz'\n    shifted_alphabet = alphabet[shift:] + alphabet[:shift]\n    translation_table = str.maketrans(alphabet + alphabet.upper(), shifted_alphabet + shifted_alphabet.upper())\n    return text.translate(translation_table)\n\ndef encrypt(text, shift):\n    return caesar(text, shift)\n\ndef decrypt(text, shift):\n    return caesar(text, shift, False)\n\nencrypted_text = 'Pbhentr vf sbhaq va hayvxryl cynprf.'\ndecrypted_text = decrypt(encrypted_text, 13)\nprint(decrypted_text)"
        }
      ]
    },
    {
      "title": "Rpg Build An Character",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 1116,
      "modified": "2026-11-18T11:41:39-03:00",
      "code": "full_dot = '●'\nempty_dot = '○'\n\n\ndef create_character(name, strength, intelligence, charisma):\n    if not isinstance(name, str):\n        return \"The character name should be a string\"\n\n    if name == \"\":\n        return \"The character should have a name\"\n\n    if len(name) > 10:\n        return \"The character name is too long\"\n\n    if \" \" in name:\n        return \"The character name should not contain spaces\"\n\n    stats = [strength, intelligence, charisma]\n\n    if any(type(stat) is not int for stat in stats):\n        return \"All stats should be integers\"\n\n    if any(stat < 1 for stat in stats):\n        return \"All stats should be no less than 1\"\n\n    if any(stat > 4 for stat in stats):\n        return \"All stats should be no more than 4\"\n\n    if sum(stats) != 7:\n        return \"The character should start with 7 points\"\n\n    def format_stat(value):\n        return \"●\" * value + \"○\" * (10 - value)\n\n    return (\n        f\"{name}\\n\"\n        f\"STR {format_stat(strength)}\\n\"\n        f\"INT {format_stat(intelligence)}\\n\"\n        f\"CHA {format_stat(charisma)}\"\n    )\n",
      "path": "Python/rpg-build-an-character.py",
      "files": [
        {
          "name": "rpg-build-an-character.py",
          "language": "python",
          "code": "full_dot = '●'\nempty_dot = '○'\n\n\ndef create_character(name, strength, intelligence, charisma):\n    if not isinstance(name, str):\n        return \"The character name should be a string\"\n\n    if name == \"\":\n        return \"The character should have a name\"\n\n    if len(name) > 10:\n        return \"The character name is too long\"\n\n    if \" \" in name:\n        return \"The character name should not contain spaces\"\n\n    stats = [strength, intelligence, charisma]\n\n    if any(type(stat) is not int for stat in stats):\n        return \"All stats should be integers\"\n\n    if any(stat < 1 for stat in stats):\n        return \"All stats should be no less than 1\"\n\n    if any(stat > 4 for stat in stats):\n        return \"All stats should be no more than 4\"\n\n    if sum(stats) != 7:\n        return \"The character should start with 7 points\"\n\n    def format_stat(value):\n        return \"●\" * value + \"○\" * (10 - value)\n\n    return (\n        f\"{name}\\n\"\n        f\"STR {format_stat(strength)}\\n\"\n        f\"INT {format_stat(intelligence)}\\n\"\n        f\"CHA {format_stat(charisma)}\"\n    )\n"
        }
      ]
    },
    {
      "title": "Build A Currency Converter",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 3336,
      "modified": "2026-11-17T10:45:11-03:00",
      "code": "const { useState, useMemo } = React;\nconst rates = { USD: 1, EUR: 0.92, GBP: 0.78, JPY: 156.7 };\n\nexport function CurrencyConverter() {\n  const [amount, setAmount] = useState(100);\n  const [fromCurrency, setFromCurrency] = useState(\"USD\");\n  const [toCurrency, setToCurrency] = useState(\"EUR\");\n  const convertedAmounts = useMemo(() => {\n    const result = {};\n    for (const currency of Object.keys(rates)) {\n      result[currency] = (Number(amount) / rates[fromCurrency]) * rates[currency];\n    }\n    return result;\n  }, [amount, fromCurrency]);\n\n  return (\n    <main className=\"converter\">\n      <style>{`\n        * { box-sizing: border-box; }\n        body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: #101619; color: #edf5f1; font-family: system-ui, sans-serif; }\n        .converter { width: 100%; max-width: 480px; padding: 32px; background: #1a2428; border: 1px solid #344348; border-radius: 24px; box-shadow: 0 24px 70px #0004; }\n        .eyebrow { font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #a7e9bc; }\n        h1 { font-size: 32px; letter-spacing: -1px; margin: 12px 0; }\n        .intro, .note { color: #a7b7b3; line-height: 1.6; }\n        label { display: block; font-size: 14px; margin: 22px 0 8px; }\n        input, select { width: 100%; padding: 14px; border: 1px solid #4a5c60; border-radius: 10px; background: #10191c; color: #fff; font: inherit; }\n        input:focus, select:focus { outline: 2px solid #a7e9bc; outline-offset: 3px; }\n        .currencies { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }\n        .result { margin-top: 28px; padding: 24px; border-radius: 14px; background: #b7f4c9; color: #10271b; }\n        .result span { display: block; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; }\n        output { display: block; margin-top: 8px; font-size: 34px; font-weight: 700; overflow-wrap: anywhere; }\n        .note { font-size: 12px; margin-bottom: 0; }\n      `}</style>\n      <div className=\"eyebrow\">CURRENCY DESK</div>\n      <h1>Currency converter</h1>\n      <p className=\"intro\">A simple way to compare four currencies.</p>\n      <label htmlFor=\"amount\">Amount</label>\n      <input id=\"amount\" type=\"number\" step=\"any\" value={amount} onChange={(event) => setAmount(event.target.value)} />\n      <div className=\"currencies\">\n        <div>\n          <label htmlFor=\"from\">From</label>\n          <select id=\"from\" value={fromCurrency} onChange={(event) => setFromCurrency(event.target.value)}>\n            {Object.keys(rates).map((currency) => <option key={currency} value={currency}>{currency}</option>)}\n          </select>\n        </div>\n        <div>\n          <label htmlFor=\"to\">To</label>\n          <select id=\"to\" value={toCurrency} onChange={(event) => setToCurrency(event.target.value)}>\n            {Object.keys(rates).map((currency) => <option key={currency} value={currency}>{currency}</option>)}\n          </select>\n        </div>\n      </div>\n      <div className=\"result\">\n        <span>Converted amount</span>\n        <output aria-live=\"polite\">{convertedAmounts[toCurrency].toFixed(2)} {toCurrency}</output>\n      </div>\n      <p className=\"note\">Fixed example rates for this demo. Not live exchange rates.</p>\n    </main>\n  );\n}",
      "path": "Front-End Development Libraries/React/build-a-currency-converter.jsx",
      "files": [
        {
          "name": "build-a-currency-converter.jsx",
          "language": "jsx",
          "code": "const { useState, useMemo } = React;\nconst rates = { USD: 1, EUR: 0.92, GBP: 0.78, JPY: 156.7 };\n\nexport function CurrencyConverter() {\n  const [amount, setAmount] = useState(100);\n  const [fromCurrency, setFromCurrency] = useState(\"USD\");\n  const [toCurrency, setToCurrency] = useState(\"EUR\");\n  const convertedAmounts = useMemo(() => {\n    const result = {};\n    for (const currency of Object.keys(rates)) {\n      result[currency] = (Number(amount) / rates[fromCurrency]) * rates[currency];\n    }\n    return result;\n  }, [amount, fromCurrency]);\n\n  return (\n    <main className=\"converter\">\n      <style>{`\n        * { box-sizing: border-box; }\n        body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: #101619; color: #edf5f1; font-family: system-ui, sans-serif; }\n        .converter { width: 100%; max-width: 480px; padding: 32px; background: #1a2428; border: 1px solid #344348; border-radius: 24px; box-shadow: 0 24px 70px #0004; }\n        .eyebrow { font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #a7e9bc; }\n        h1 { font-size: 32px; letter-spacing: -1px; margin: 12px 0; }\n        .intro, .note { color: #a7b7b3; line-height: 1.6; }\n        label { display: block; font-size: 14px; margin: 22px 0 8px; }\n        input, select { width: 100%; padding: 14px; border: 1px solid #4a5c60; border-radius: 10px; background: #10191c; color: #fff; font: inherit; }\n        input:focus, select:focus { outline: 2px solid #a7e9bc; outline-offset: 3px; }\n        .currencies { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }\n        .result { margin-top: 28px; padding: 24px; border-radius: 14px; background: #b7f4c9; color: #10271b; }\n        .result span { display: block; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; }\n        output { display: block; margin-top: 8px; font-size: 34px; font-weight: 700; overflow-wrap: anywhere; }\n        .note { font-size: 12px; margin-bottom: 0; }\n      `}</style>\n      <div className=\"eyebrow\">CURRENCY DESK</div>\n      <h1>Currency converter</h1>\n      <p className=\"intro\">A simple way to compare four currencies.</p>\n      <label htmlFor=\"amount\">Amount</label>\n      <input id=\"amount\" type=\"number\" step=\"any\" value={amount} onChange={(event) => setAmount(event.target.value)} />\n      <div className=\"currencies\">\n        <div>\n          <label htmlFor=\"from\">From</label>\n          <select id=\"from\" value={fromCurrency} onChange={(event) => setFromCurrency(event.target.value)}>\n            {Object.keys(rates).map((currency) => <option key={currency} value={currency}>{currency}</option>)}\n          </select>\n        </div>\n        <div>\n          <label htmlFor=\"to\">To</label>\n          <select id=\"to\" value={toCurrency} onChange={(event) => setToCurrency(event.target.value)}>\n            {Object.keys(rates).map((currency) => <option key={currency} value={currency}>{currency}</option>)}\n          </select>\n        </div>\n      </div>\n      <div className=\"result\">\n        <span>Converted amount</span>\n        <output aria-live=\"polite\">{convertedAmounts[toCurrency].toFixed(2)} {toCurrency}</output>\n      </div>\n      <p className=\"note\">Fixed example rates for this demo. Not live exchange rates.</p>\n    </main>\n  );\n}"
        }
      ]
    },
    {
      "title": "Build A Shopping List App",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 1501,
      "modified": "2026-11-17T10:15:28-03:00",
      "code": "const { useState, useMemo, useCallback } = React;\nconst items = [\"Apples\", \"Bananas\", \"Strawberries\", \"Blueberries\", \"Mangoes\", \"Pineapple\", \"Lettuce\", \"Broccoli\", \"Paper Towels\", \"Dish Soap\"];\nlet prevToggleItem = null;\nexport const ShoppingList = () => {\n  const [query, setQuery] = useState(\"\");\n  const [selectedItems, setSelectedItems] = useState([]);\n  const toggleItem = useCallback((item) => { setSelectedItems((prev) => prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]); }, [setSelectedItems]);\n  if (prevToggleItem !== toggleItem) { console.log(\"New toggleItem function\"); prevToggleItem = toggleItem; } else { console.log(\"Current toggleItem function\"); }\n  const filteredItems = useMemo(() => { console.log(\"Filtering items...\"); return items.filter((item) => item.toLowerCase().includes(query.toLowerCase())); }, [query]);\n  return (<div className=\"container\"><h1>Shopping List</h1><form><label htmlFor=\"search\">Search for an item:</label><input value={query} onChange={(e) => setQuery(e.target.value)} type=\"search\" id=\"search\" placeholder=\"Search...\" aria-describedby=\"search-description\" /><p id=\"search-description\">Type to filter the list below:</p><ul>{filteredItems.map((item) => { const isChecked = selectedItems.includes(item); return (<li key={item} style={{textDecoration: isChecked ? \"line-through\" : \"none\"}}><label><input type=\"checkbox\" checked={isChecked} onChange={() => toggleItem(item)} />{item}</label></li>); })}</ul></form></div>);\n};",
      "path": "Front-End Development Libraries/React/build-a-shopping-list-app.jsx",
      "files": [
        {
          "name": "build-a-shopping-list-app.jsx",
          "language": "jsx",
          "code": "const { useState, useMemo, useCallback } = React;\nconst items = [\"Apples\", \"Bananas\", \"Strawberries\", \"Blueberries\", \"Mangoes\", \"Pineapple\", \"Lettuce\", \"Broccoli\", \"Paper Towels\", \"Dish Soap\"];\nlet prevToggleItem = null;\nexport const ShoppingList = () => {\n  const [query, setQuery] = useState(\"\");\n  const [selectedItems, setSelectedItems] = useState([]);\n  const toggleItem = useCallback((item) => { setSelectedItems((prev) => prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]); }, [setSelectedItems]);\n  if (prevToggleItem !== toggleItem) { console.log(\"New toggleItem function\"); prevToggleItem = toggleItem; } else { console.log(\"Current toggleItem function\"); }\n  const filteredItems = useMemo(() => { console.log(\"Filtering items...\"); return items.filter((item) => item.toLowerCase().includes(query.toLowerCase())); }, [query]);\n  return (<div className=\"container\"><h1>Shopping List</h1><form><label htmlFor=\"search\">Search for an item:</label><input value={query} onChange={(e) => setQuery(e.target.value)} type=\"search\" id=\"search\" placeholder=\"Search...\" aria-describedby=\"search-description\" /><p id=\"search-description\">Type to filter the list below:</p><ul>{filteredItems.map((item) => { const isChecked = selectedItems.includes(item); return (<li key={item} style={{textDecoration: isChecked ? \"line-through\" : \"none\"}}><label><input type=\"checkbox\" checked={isChecked} onChange={() => toggleItem(item)} />{item}</label></li>); })}</ul></form></div>);\n};"
        }
      ]
    },
    {
      "title": "Build a Book Inventory App",
      "track": "Front-End Development Libraries",
      "subcategory": "HTML and CSS",
      "stack": "HTML + CSS",
      "language": "html",
      "size": 4503,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Book Inventory</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n\n  <h1>Book Inventory</h1>\n\n  <table>\n    <thead>\n      <tr>\n        <th>Title</th>\n        <th>Author</th>\n        <th>Category</th>\n        <th>Status</th>\n        <th>Rate</th>\n      </tr>\n    </thead>\n\n    <tbody>\n      <tr class=\"read\">\n        <td>Clean Code</td>\n        <td>Robert C. Martin</td>\n        <td>Programming</td>\n        <td>\n          <span class=\"status\">Read</span>\n        </td>\n        <td>\n          <span class=\"rate three\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n\n      <tr class=\"to-read\">\n        <td>The Pragmatic Programmer</td>\n        <td>Andrew Hunt</td>\n        <td>Programming</td>\n        <td>\n          <span class=\"status\">To Read</span>\n        </td>\n        <td>\n          <span class=\"rate\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n\n      <tr class=\"in-progress\">\n        <td>Design Patterns</td>\n        <td>Erich Gamma</td>\n        <td>Software Design</td>\n        <td>\n          <span class=\"status\">In Progress</span>\n        </td>\n        <td>\n          <span class=\"rate\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n\n      <tr class=\"read\">\n        <td>JavaScript: The Good Parts</td>\n        <td>Douglas Crockford</td>\n        <td>JavaScript</td>\n        <td>\n          <span class=\"status\">Read</span>\n        </td>\n        <td>\n          <span class=\"rate two\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n\n      <tr class=\"read\">\n        <td>Eloquent JavaScript</td>\n        <td>Marijn Haverbeke</td>\n        <td>JavaScript</td>\n        <td>\n          <span class=\"status\">Read</span>\n        </td>\n        <td>\n          <span class=\"rate one\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n</body>\n</html>",
      "path": "Front-End Development Libraries/HTML and CSS/Build a Book Inventory App",
      "files": [
        {
          "name": "index.html",
          "language": "html",
          "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Book Inventory</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n\n  <h1>Book Inventory</h1>\n\n  <table>\n    <thead>\n      <tr>\n        <th>Title</th>\n        <th>Author</th>\n        <th>Category</th>\n        <th>Status</th>\n        <th>Rate</th>\n      </tr>\n    </thead>\n\n    <tbody>\n      <tr class=\"read\">\n        <td>Clean Code</td>\n        <td>Robert C. Martin</td>\n        <td>Programming</td>\n        <td>\n          <span class=\"status\">Read</span>\n        </td>\n        <td>\n          <span class=\"rate three\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n\n      <tr class=\"to-read\">\n        <td>The Pragmatic Programmer</td>\n        <td>Andrew Hunt</td>\n        <td>Programming</td>\n        <td>\n          <span class=\"status\">To Read</span>\n        </td>\n        <td>\n          <span class=\"rate\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n\n      <tr class=\"in-progress\">\n        <td>Design Patterns</td>\n        <td>Erich Gamma</td>\n        <td>Software Design</td>\n        <td>\n          <span class=\"status\">In Progress</span>\n        </td>\n        <td>\n          <span class=\"rate\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n\n      <tr class=\"read\">\n        <td>JavaScript: The Good Parts</td>\n        <td>Douglas Crockford</td>\n        <td>JavaScript</td>\n        <td>\n          <span class=\"status\">Read</span>\n        </td>\n        <td>\n          <span class=\"rate two\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n\n      <tr class=\"read\">\n        <td>Eloquent JavaScript</td>\n        <td>Marijn Haverbeke</td>\n        <td>JavaScript</td>\n        <td>\n          <span class=\"status\">Read</span>\n        </td>\n        <td>\n          <span class=\"rate one\">\n            <span></span>\n            <span></span>\n            <span></span>\n          </span>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n</body>\n</html>"
        },
        {
          "name": "styles.css",
          "language": "css",
          "code": "body {\n  font-family: Arial, sans-serif;\n  background-color: #f4f4f4;\n  padding: 30px;\n}\n\nh1 {\n  text-align: center;\n}\n\ntable {\n  width: 100%;\n  border-collapse: collapse;\n  background-color: white;\n}\n\nth,\ntd {\n  padding: 15px;\n  border: 1px solid #ccc;\n  text-align: center;\n}\n\nth {\n  background-color: #222;\n  color: white;\n}\n\n/* Read rows */\ntr[class=\"read\"] {\n  background-image: linear-gradient(\n    90deg,\n    #d4edda,\n    #b8e5c2\n  );\n}\n\n/* To Read rows */\ntr[class=\"to-read\"] {\n  background-image: linear-gradient(\n    90deg,\n    #fff3cd,\n    #ffe69c\n  );\n}\n\n/* In Progress rows */\ntr[class=\"in-progress\"] {\n  background-image: linear-gradient(\n    90deg,\n    #cfe2ff,\n    #9ec5fe\n  );\n}\n\n/* All spans */\nspan {\n  display: inline-block;\n}\n\n/* To Read status */\ntr[class=\"to-read\"] span[class=\"status\"] {\n  border: 1px solid #997404;\n  background-image: linear-gradient(\n    #fff3cd,\n    #ffda6a\n  );\n}\n\n/* Read status */\ntr[class=\"read\"] span[class=\"status\"] {\n  border: 1px solid #146c43;\n  background-image: linear-gradient(\n    #d1e7dd,\n    #75b798\n  );\n}\n\n/* In Progress status */\ntr[class=\"in-progress\"] span[class=\"status\"] {\n  border: 1px solid #084298;\n  background-image: linear-gradient(\n    #cfe2ff,\n    #6ea8fe\n  );\n}\n\n/* Status and rate */\nspan[class=\"status\"],\nspan[class^=\"rate\"] {\n  height: 25px;\n  width: 100px;\n  padding: 5px;\n}\n\n/* Rating circles */\nspan[class^=\"rate\"] > span {\n  border: 1px solid #333;\n  border-radius: 50%;\n  margin: 2px;\n  height: 15px;\n  width: 15px;\n  background-color: white;\n}\n\n/* One-star rating */\nspan[class~=\"one\"] > span:first-child {\n  background-image: linear-gradient(\n    #ffd700,\n    #ffb300\n  );\n}\n\n/* Two-star rating */\nspan[class~=\"two\"] > span:first-child,\nspan[class~=\"two\"] > span:nth-child(2) {\n  background-image: linear-gradient(\n    #ffd700,\n    #ffb300\n  );\n}\n\n/* Three-star rating */\nspan[class~=\"three\"] > span {\n  background-image: linear-gradient(\n    #ffd700,\n    #ffb300\n  );\n}"
        }
      ]
    },
    {
      "title": "Build a Page of Playing Cards",
      "track": "Front-End Development Libraries",
      "subcategory": "HTML and CSS",
      "stack": "HTML + CSS",
      "language": "html",
      "size": 1463,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Playing Cards</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n\n  <main id=\"playing-cards\">\n\n    <div class=\"card\">\n      <div class=\"left\">A♠</div>\n      <div class=\"middle\">\n        <span>♠</span>\n        <span>♠</span>\n        <span>♠</span>\n      </div>\n      <div class=\"right\">A♠</div>\n    </div>\n\n    <div class=\"card\">\n      <div class=\"left\">K♥</div>\n      <div class=\"middle\">\n        <span>♥</span>\n        <span>♥</span>\n        <span>♥</span>\n      </div>\n      <div class=\"right\">K♥</div>\n    </div>\n\n    <div class=\"card\">\n      <div class=\"left\">Q♣</div>\n      <div class=\"middle\">\n        <span>♣</span>\n        <span>♣</span>\n        <span>♣</span>\n      </div>\n      <div class=\"right\">Q♣</div>\n    </div>\n\n  </main>\n\n</body>\n</html>\n",
      "path": "Front-End Development Libraries/HTML and CSS/Build a Page of Playing Cards",
      "files": [
        {
          "name": "index.html",
          "language": "html",
          "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Playing Cards</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n\n  <main id=\"playing-cards\">\n\n    <div class=\"card\">\n      <div class=\"left\">A♠</div>\n      <div class=\"middle\">\n        <span>♠</span>\n        <span>♠</span>\n        <span>♠</span>\n      </div>\n      <div class=\"right\">A♠</div>\n    </div>\n\n    <div class=\"card\">\n      <div class=\"left\">K♥</div>\n      <div class=\"middle\">\n        <span>♥</span>\n        <span>♥</span>\n        <span>♥</span>\n      </div>\n      <div class=\"right\">K♥</div>\n    </div>\n\n    <div class=\"card\">\n      <div class=\"left\">Q♣</div>\n      <div class=\"middle\">\n        <span>♣</span>\n        <span>♣</span>\n        <span>♣</span>\n      </div>\n      <div class=\"right\">Q♣</div>\n    </div>\n\n  </main>\n\n</body>\n</html>\n"
        },
        {
          "name": "styles.css",
          "language": "css",
          "code": "#playing-cards {\n  display: flex;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.card {\n  width: 200px;\n  height: 300px;\n\n  display: flex;\n  justify-content: space-between;\n\n  border: 2px solid black;\n  border-radius: 10px;\n  padding: 15px;\n  box-sizing: border-box;\n}\n\n.left {\n  align-self: flex-start;\n}\n\n.middle {\n  align-self: center;\n  display: flex;\n  flex-direction: column;\n}\n\n.right {\n  align-self: flex-end;\n}\n"
        }
      ]
    },
    {
      "title": "Build a Product Landing Page",
      "track": "Front-End Development Libraries",
      "subcategory": "HTML and CSS",
      "stack": "HTML + CSS",
      "language": "html",
      "size": 3897,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>Product Landing Page</title>\n    <link rel=\"stylesheet\" href=\"styles.css\" />\n  </head>\n  <body>\n    <header id=\"header\">\n      <img id=\"header-img\" src=\"https://cdn.freecodecamp.org/platform/universal/fcc_primary.svg\" alt=\"Bright Brew logo\" />\n      <nav id=\"nav-bar\">\n        <a class=\"nav-link\" href=\"#features\">Features</a>\n        <a class=\"nav-link\" href=\"#video-section\">Demo</a>\n        <a class=\"nav-link\" href=\"#pricing\">Pricing</a>\n      </nav>\n    </header>\n\n    <main>\n      <section id=\"hero\">\n        <h1>Bright Brew Coffee Kit</h1>\n        <p>A compact pour-over kit for better mornings anywhere.</p>\n        <form id=\"form\" action=\"https://www.freecodecamp.org/email-submit\">\n          <input id=\"email\" name=\"email\" type=\"email\" placeholder=\"Enter your email address\" required />\n          <input id=\"submit\" type=\"submit\" value=\"Get Updates\" />\n        </form>\n      </section>\n\n      <section id=\"features\">\n        <div class=\"feature\">\n          <h2>Portable</h2>\n          <p>Everything packs into one slim case for travel, office, or home.</p>\n        </div>\n        <div class=\"feature\">\n          <h2>Reusable</h2>\n          <p>The stainless filter reduces waste and keeps flavor clear.</p>\n        </div>\n        <div class=\"feature\">\n          <h2>Precise</h2>\n          <p>Simple markings help you brew a consistent cup every time.</p>\n        </div>\n      </section>\n\n      <section id=\"video-section\">\n        <iframe id=\"video\" src=\"https://www.youtube.com/embed/tgbNymZ7vqY\" title=\"Product demo\"></iframe>\n      </section>\n\n      <section id=\"pricing\">\n        <article class=\"plan\">\n          <h2>Starter Kit</h2>\n          <p>$39</p>\n        </article>\n        <article class=\"plan\">\n          <h2>Travel Kit</h2>\n          <p>$59</p>\n        </article>\n        <article class=\"plan\">\n          <h2>Gift Kit</h2>\n          <p>$79</p>\n        </article>\n      </section>\n    </main>\n  </body>\n</html>",
      "path": "Front-End Development Libraries/HTML and CSS/Build a Product Landing Page",
      "files": [
        {
          "name": "index.html",
          "language": "html",
          "code": "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>Product Landing Page</title>\n    <link rel=\"stylesheet\" href=\"styles.css\" />\n  </head>\n  <body>\n    <header id=\"header\">\n      <img id=\"header-img\" src=\"https://cdn.freecodecamp.org/platform/universal/fcc_primary.svg\" alt=\"Bright Brew logo\" />\n      <nav id=\"nav-bar\">\n        <a class=\"nav-link\" href=\"#features\">Features</a>\n        <a class=\"nav-link\" href=\"#video-section\">Demo</a>\n        <a class=\"nav-link\" href=\"#pricing\">Pricing</a>\n      </nav>\n    </header>\n\n    <main>\n      <section id=\"hero\">\n        <h1>Bright Brew Coffee Kit</h1>\n        <p>A compact pour-over kit for better mornings anywhere.</p>\n        <form id=\"form\" action=\"https://www.freecodecamp.org/email-submit\">\n          <input id=\"email\" name=\"email\" type=\"email\" placeholder=\"Enter your email address\" required />\n          <input id=\"submit\" type=\"submit\" value=\"Get Updates\" />\n        </form>\n      </section>\n\n      <section id=\"features\">\n        <div class=\"feature\">\n          <h2>Portable</h2>\n          <p>Everything packs into one slim case for travel, office, or home.</p>\n        </div>\n        <div class=\"feature\">\n          <h2>Reusable</h2>\n          <p>The stainless filter reduces waste and keeps flavor clear.</p>\n        </div>\n        <div class=\"feature\">\n          <h2>Precise</h2>\n          <p>Simple markings help you brew a consistent cup every time.</p>\n        </div>\n      </section>\n\n      <section id=\"video-section\">\n        <iframe id=\"video\" src=\"https://www.youtube.com/embed/tgbNymZ7vqY\" title=\"Product demo\"></iframe>\n      </section>\n\n      <section id=\"pricing\">\n        <article class=\"plan\">\n          <h2>Starter Kit</h2>\n          <p>$39</p>\n        </article>\n        <article class=\"plan\">\n          <h2>Travel Kit</h2>\n          <p>$59</p>\n        </article>\n        <article class=\"plan\">\n          <h2>Gift Kit</h2>\n          <p>$79</p>\n        </article>\n      </section>\n    </main>\n  </body>\n</html>"
        },
        {
          "name": "styles.css",
          "language": "css",
          "code": "* {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  font-family: Arial, sans-serif;\n  color: #1f2933;\n  background: #f7f4ee;\n}\n\n#header {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  min-height: 72px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  padding: 1rem 2rem;\n  background: #ffffff;\n  border-bottom: 1px solid #d7d0c3;\n  z-index: 10;\n}\n\n#header-img {\n  width: 180px;\n  max-width: 40%;\n}\n\n#nav-bar {\n  position: fixed;\n  top: 0;\n  right: 0;\n  display: flex;\n  gap: 1rem;\n  padding: 1.6rem 2rem;\n  background: #ffffff;\n}\n\n.nav-link {\n  color: #1f2933;\n  font-weight: 700;\n  text-decoration: none;\n}\n\nmain {\n  padding-top: 96px;\n}\n\nsection {\n  padding: 3rem 2rem;\n  max-width: 960px;\n  margin: 0 auto;\n}\n\n#hero {\n  text-align: center;\n}\n\n#form {\n  display: flex;\n  justify-content: center;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n\n#email {\n  min-width: 260px;\n  padding: 0.75rem;\n}\n\n#submit {\n  padding: 0.75rem 1.2rem;\n  border: 0;\n  background: #2f855a;\n  color: white;\n  cursor: pointer;\n}\n\n#features,\n#pricing {\n  display: flex;\n  gap: 1rem;\n}\n\n.feature,\n.plan {\n  flex: 1;\n  padding: 1rem;\n  background: white;\n  border: 1px solid #d7d0c3;\n}\n\n#video {\n  display: block;\n  width: 100%;\n  max-width: 720px;\n  height: 405px;\n  margin: 0 auto;\n  border: 0;\n}\n\n@media (max-width: 700px) {\n  #header,\n  #nav-bar,\n  #features,\n  #pricing,\n  #form {\n    flex-direction: column;\n    align-items: center;\n  }\n\n  #nav-bar {\n    position: fixed;\n    width: 100%;\n    padding: 0.5rem;\n  }\n\n  main {\n    padding-top: 150px;\n  }\n\n  #video {\n    height: 260px;\n  }\n}"
        }
      ]
    },
    {
      "title": "Build a Technical Documentation Page",
      "track": "Front-End Development Libraries",
      "subcategory": "HTML and CSS",
      "stack": "HTML + CSS",
      "language": "html",
      "size": 4432,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>CSS Grid Documentation</title>\n    <link rel=\"stylesheet\" href=\"styles.css\" />\n  </head>\n  <body>\n    <nav id=\"navbar\">\n      <header>CSS Grid Docs</header>\n      <a class=\"nav-link\" href=\"#Grid_Basics\">Grid Basics</a>\n      <a class=\"nav-link\" href=\"#Creating_Columns\">Creating Columns</a>\n      <a class=\"nav-link\" href=\"#Placing_Items\">Placing Items</a>\n      <a class=\"nav-link\" href=\"#Responsive_Layouts\">Responsive Layouts</a>\n      <a class=\"nav-link\" href=\"#Grid_Accessibility\">Grid Accessibility</a>\n    </nav>\n\n    <main id=\"main-doc\">\n      <section class=\"main-section\" id=\"Grid_Basics\">\n        <header>Grid Basics</header>\n        <p>CSS Grid is a two-dimensional layout system for arranging content in rows and columns.</p>\n        <p>A grid container is created by setting the display property to grid on a parent element.</p>\n        <code>display: grid;</code>\n        <ul>\n          <li>Use grid for page regions and card layouts.</li>\n          <li>Use clear spacing so content is easy to scan.</li>\n        </ul>\n      </section>\n\n      <section class=\"main-section\" id=\"Creating_Columns\">\n        <header>Creating Columns</header>\n        <p>Columns are defined with grid-template-columns, which accepts fixed, flexible, and repeated values.</p>\n        <p>The fr unit distributes remaining space across tracks in a predictable way.</p>\n        <code>grid-template-columns: 1fr 2fr;</code>\n      </section>\n\n      <section class=\"main-section\" id=\"Placing_Items\">\n        <header>Placing Items</header>\n        <p>Grid items can be placed automatically or assigned to named grid lines.</p>\n        <p>Line-based placement makes complex interfaces easier to maintain.</p>\n        <code>grid-column: 1 / 3;</code>\n        <ul>\n          <li>Let auto-placement handle simple flows.</li>\n          <li>Use line numbers when an item must span tracks.</li>\n        </ul>\n      </section>\n\n      <section class=\"main-section\" id=\"Responsive_Layouts\">\n        <header>Responsive Layouts</header>\n        <p>Responsive grids can adapt without many breakpoints by using minmax and repeat.</p>\n        <p>Media queries are still useful when the whole layout needs to change at a specific width.</p>\n        <code>grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));</code>\n      </section>\n\n      <section class=\"main-section\" id=\"Grid_Accessibility\">\n        <header>Grid Accessibility</header>\n        <p>Grid changes visual layout, but it should not create a confusing reading order.</p>\n        <p>Keep related content together in the source so keyboard and screen reader users have a logical path.</p>\n        <code>gap: 1rem;</code>\n        <ul>\n          <li>Preserve meaningful document structure.</li>\n        </ul>\n      </section>\n    </main>\n  </body>\n</html>",
      "path": "Front-End Development Libraries/HTML and CSS/Build a Technical Documentation Page",
      "files": [
        {
          "name": "index.html",
          "language": "html",
          "code": "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>CSS Grid Documentation</title>\n    <link rel=\"stylesheet\" href=\"styles.css\" />\n  </head>\n  <body>\n    <nav id=\"navbar\">\n      <header>CSS Grid Docs</header>\n      <a class=\"nav-link\" href=\"#Grid_Basics\">Grid Basics</a>\n      <a class=\"nav-link\" href=\"#Creating_Columns\">Creating Columns</a>\n      <a class=\"nav-link\" href=\"#Placing_Items\">Placing Items</a>\n      <a class=\"nav-link\" href=\"#Responsive_Layouts\">Responsive Layouts</a>\n      <a class=\"nav-link\" href=\"#Grid_Accessibility\">Grid Accessibility</a>\n    </nav>\n\n    <main id=\"main-doc\">\n      <section class=\"main-section\" id=\"Grid_Basics\">\n        <header>Grid Basics</header>\n        <p>CSS Grid is a two-dimensional layout system for arranging content in rows and columns.</p>\n        <p>A grid container is created by setting the display property to grid on a parent element.</p>\n        <code>display: grid;</code>\n        <ul>\n          <li>Use grid for page regions and card layouts.</li>\n          <li>Use clear spacing so content is easy to scan.</li>\n        </ul>\n      </section>\n\n      <section class=\"main-section\" id=\"Creating_Columns\">\n        <header>Creating Columns</header>\n        <p>Columns are defined with grid-template-columns, which accepts fixed, flexible, and repeated values.</p>\n        <p>The fr unit distributes remaining space across tracks in a predictable way.</p>\n        <code>grid-template-columns: 1fr 2fr;</code>\n      </section>\n\n      <section class=\"main-section\" id=\"Placing_Items\">\n        <header>Placing Items</header>\n        <p>Grid items can be placed automatically or assigned to named grid lines.</p>\n        <p>Line-based placement makes complex interfaces easier to maintain.</p>\n        <code>grid-column: 1 / 3;</code>\n        <ul>\n          <li>Let auto-placement handle simple flows.</li>\n          <li>Use line numbers when an item must span tracks.</li>\n        </ul>\n      </section>\n\n      <section class=\"main-section\" id=\"Responsive_Layouts\">\n        <header>Responsive Layouts</header>\n        <p>Responsive grids can adapt without many breakpoints by using minmax and repeat.</p>\n        <p>Media queries are still useful when the whole layout needs to change at a specific width.</p>\n        <code>grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));</code>\n      </section>\n\n      <section class=\"main-section\" id=\"Grid_Accessibility\">\n        <header>Grid Accessibility</header>\n        <p>Grid changes visual layout, but it should not create a confusing reading order.</p>\n        <p>Keep related content together in the source so keyboard and screen reader users have a logical path.</p>\n        <code>gap: 1rem;</code>\n        <ul>\n          <li>Preserve meaningful document structure.</li>\n        </ul>\n      </section>\n    </main>\n  </body>\n</html>"
        },
        {
          "name": "styles.css",
          "language": "css",
          "code": "* {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  color: #1f2933;\n  background: #f7f9fb;\n  font-family: Arial, Helvetica, sans-serif;\n  line-height: 1.6;\n}\n\n#navbar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 260px;\n  height: 100vh;\n  padding: 24px 18px;\n  background: #102a43;\n  border-right: 4px solid #38bec9;\n  overflow-y: auto;\n}\n\n#navbar header {\n  color: #ffffff;\n  font-size: 1.45rem;\n  font-weight: 700;\n  margin-bottom: 18px;\n}\n\n.nav-link {\n  display: block;\n  color: #d9e2ec;\n  text-decoration: none;\n  padding: 12px 8px;\n  border-top: 1px solid rgba(255, 255, 255, 0.15);\n}\n\n.nav-link:hover {\n  color: #ffffff;\n  background: rgba(255, 255, 255, 0.08);\n}\n\n#main-doc {\n  margin-left: 260px;\n  padding: 36px 48px;\n  max-width: 980px;\n}\n\n.main-section {\n  margin-bottom: 38px;\n}\n\n.main-section header {\n  font-size: 1.8rem;\n  color: #102a43;\n  font-weight: 700;\n}\n\ncode {\n  display: block;\n  padding: 12px 14px;\n  margin: 12px 0;\n  color: #f8fafc;\n  background: #243b53;\n  border-left: 4px solid #38bec9;\n  border-radius: 4px;\n  white-space: pre-wrap;\n}\n\nli {\n  margin-bottom: 6px;\n}\n\n@media (max-width: 760px) {\n  #navbar {\n    position: static;\n    width: 100%;\n    height: auto;\n    border-right: 0;\n    border-bottom: 4px solid #38bec9;\n  }\n\n  #main-doc {\n    margin-left: 0;\n    padding: 24px 18px;\n  }\n}"
        }
      ]
    },
    {
      "title": "Solution for Build a Personal Portfolio Webpage",
      "track": "Front-End Development Libraries",
      "subcategory": "HTML and CSS",
      "stack": "HTML + CSS",
      "language": "html",
      "size": 2075,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>Personal Portfolio</title>\n    <link rel=\"stylesheet\" href=\"styles.css\" />\n  </head>\n  <body>\n    <nav id=\"navbar\">\n      <a href=\"#welcome-section\">Welcome</a>\n      <a href=\"#project-section\">Projects</a>\n      <a id=\"profile-link\" href=\"https://www.freecodecamp.org/timtt\" target=\"_blank\">Profile</a>\n    </nav>\n\n    <section id=\"welcome-section\">\n      <h1>Hi, I build clean web experiences.</h1>\n    </section>\n\n    <section id=\"project-section\">\n      <h2>Projects</h2>\n      <article class=\"project-tile\">\n        <h3>Responsive Portfolio</h3>\n        <p>A small responsive portfolio built with HTML and CSS.</p>\n        <a href=\"https://www.freecodecamp.org/learn\" target=\"_blank\">View project</a>\n      </article>\n    </section>\n  </body>\n</html>",
      "path": "Front-End Development Libraries/HTML and CSS/Solution for Build a Personal Portfolio Webpage",
      "files": [
        {
          "name": "index.html",
          "language": "html",
          "code": "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>Personal Portfolio</title>\n    <link rel=\"stylesheet\" href=\"styles.css\" />\n  </head>\n  <body>\n    <nav id=\"navbar\">\n      <a href=\"#welcome-section\">Welcome</a>\n      <a href=\"#project-section\">Projects</a>\n      <a id=\"profile-link\" href=\"https://www.freecodecamp.org/timtt\" target=\"_blank\">Profile</a>\n    </nav>\n\n    <section id=\"welcome-section\">\n      <h1>Hi, I build clean web experiences.</h1>\n    </section>\n\n    <section id=\"project-section\">\n      <h2>Projects</h2>\n      <article class=\"project-tile\">\n        <h3>Responsive Portfolio</h3>\n        <p>A small responsive portfolio built with HTML and CSS.</p>\n        <a href=\"https://www.freecodecamp.org/learn\" target=\"_blank\">View project</a>\n      </article>\n    </section>\n  </body>\n</html>"
        },
        {
          "name": "styles.css",
          "language": "css",
          "code": "* {\n  box-sizing: border-box;\n}\n\nhtml {\n  scroll-behavior: smooth;\n}\n\nbody {\n  margin: 0;\n  font-family: Arial, sans-serif;\n  color: #202124;\n  background: #f7f7f2;\n}\n\n#navbar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  z-index: 10;\n  display: flex;\n  justify-content: center;\n  gap: 24px;\n  padding: 16px;\n  background: #202124;\n}\n\n#navbar a {\n  color: white;\n  text-decoration: none;\n  font-weight: bold;\n}\n\n#welcome-section {\n  height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 80px 24px 24px;\n  text-align: center;\n  background: linear-gradient(135deg, #f5d547, #8bd3dd);\n}\n\n#welcome-section h1 {\n  max-width: 720px;\n  font-size: 3rem;\n}\n\n#project-section {\n  padding: 80px 24px;\n  max-width: 900px;\n  margin: 0 auto;\n}\n\n.project-tile {\n  border: 2px solid #202124;\n  padding: 24px;\n  background: white;\n}\n\n.project-tile a {\n  color: #005f73;\n  font-weight: bold;\n}\n\n@media (max-width: 600px) {\n  #navbar {\n    gap: 12px;\n    padding: 12px;\n  }\n\n  #welcome-section h1 {\n    font-size: 2rem;\n  }\n}"
        }
      ]
    },
    {
      "title": "Solution for Build a Survey Form",
      "track": "Front-End Development Libraries",
      "subcategory": "HTML and CSS",
      "stack": "HTML",
      "language": "html",
      "size": 1301,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "<h1 id=\"title\">Pesquisa</h1>\n\n<p id=\"description\">Responda às perguntas abaixo.</p>\n\n<form id=\"survey-form\">\n\n  <label id=\"name-label\" for=\"name\">Nome</label>\n  <input\n    id=\"name\"\n    type=\"text\"\n    placeholder=\"Digite seu nome\"\n    required\n  >\n\n  <label id=\"email-label\" for=\"email\">E-mail</label>\n  <input\n    id=\"email\"\n    type=\"email\"\n    placeholder=\"Digite seu e-mail\"\n    required\n  >\n\n  <label id=\"number-label\" for=\"number\">Idade</label>\n  <input\n    id=\"number\"\n    type=\"number\"\n    min=\"10\"\n    max=\"100\"\n    placeholder=\"Digite sua idade\"\n  >\n\n  <label for=\"dropdown\">Escolha uma opção:</label>\n  <select id=\"dropdown\">\n    <option value=\"opcao1\">Opção 1</option>\n    <option value=\"opcao2\">Opção 2</option>\n  </select>\n\n  <p>Você gostou?</p>\n\n  <label>\n    <input type=\"radio\" name=\"gostou\" value=\"sim\">\n    Sim\n  </label>\n\n  <label>\n    <input type=\"radio\" name=\"gostou\" value=\"nao\">\n    Não\n  </label>\n\n  <p>Quais recursos você utiliza?</p>\n\n  <label>\n    <input type=\"checkbox\" value=\"html\">\n    HTML\n  </label>\n\n  <label>\n    <input type=\"checkbox\" value=\"css\">\n    CSS\n  </label>\n\n  <textarea placeholder=\"Deixe seu comentário\"></textarea>\n\n  <button id=\"submit\" type=\"submit\">Enviar</button>\n\n</form>",
      "path": "Front-End Development Libraries/HTML and CSS/Solution for Build a Survey Form",
      "files": [
        {
          "name": "index.html",
          "language": "html",
          "code": "<h1 id=\"title\">Pesquisa</h1>\n\n<p id=\"description\">Responda às perguntas abaixo.</p>\n\n<form id=\"survey-form\">\n\n  <label id=\"name-label\" for=\"name\">Nome</label>\n  <input\n    id=\"name\"\n    type=\"text\"\n    placeholder=\"Digite seu nome\"\n    required\n  >\n\n  <label id=\"email-label\" for=\"email\">E-mail</label>\n  <input\n    id=\"email\"\n    type=\"email\"\n    placeholder=\"Digite seu e-mail\"\n    required\n  >\n\n  <label id=\"number-label\" for=\"number\">Idade</label>\n  <input\n    id=\"number\"\n    type=\"number\"\n    min=\"10\"\n    max=\"100\"\n    placeholder=\"Digite sua idade\"\n  >\n\n  <label for=\"dropdown\">Escolha uma opção:</label>\n  <select id=\"dropdown\">\n    <option value=\"opcao1\">Opção 1</option>\n    <option value=\"opcao2\">Opção 2</option>\n  </select>\n\n  <p>Você gostou?</p>\n\n  <label>\n    <input type=\"radio\" name=\"gostou\" value=\"sim\">\n    Sim\n  </label>\n\n  <label>\n    <input type=\"radio\" name=\"gostou\" value=\"nao\">\n    Não\n  </label>\n\n  <p>Quais recursos você utiliza?</p>\n\n  <label>\n    <input type=\"checkbox\" value=\"html\">\n    HTML\n  </label>\n\n  <label>\n    <input type=\"checkbox\" value=\"css\">\n    CSS\n  </label>\n\n  <textarea placeholder=\"Deixe seu comentário\"></textarea>\n\n  <button id=\"submit\" type=\"submit\">Enviar</button>\n\n</form>"
        }
      ]
    },
    {
      "title": "Solution for Build a Tribute Page",
      "track": "Front-End Development Libraries",
      "subcategory": "HTML and CSS",
      "stack": "HTML + CSS",
      "language": "html",
      "size": 1120,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "<!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Tribute Page</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n\n<body>\n  <main id=\"main\">\n\n    <h1 id=\"title\">Alan Turing</h1>\n\n    <figure id=\"img-div\">\n      <img\n        id=\"image\"\n        src=\"https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg\"\n        alt=\"Alan Turing\"\n      >\n\n      <figcaption id=\"img-caption\">\n        Alan Turing, matemático e pioneiro da ciência da computação.\n      </figcaption>\n    </figure>\n\n    <div id=\"tribute-info\">\n      Alan Turing foi um matemático britânico conhecido por suas importantes contribuições para a computação, criptografia e inteligência artificial.\n    </div>\n\n    <a\n      id=\"tribute-link\"\n      href=\"https://en.wikipedia.org/wiki/Alan_Turing\"\n      target=\"_blank\"\n    >\n      Saiba mais sobre Alan Turing\n    </a>\n\n  </main>\n</body>\n</html>",
      "path": "Front-End Development Libraries/HTML and CSS/Solution for Build a Tribute Page",
      "files": [
        {
          "name": "index.html",
          "language": "html",
          "code": "<!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Tribute Page</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n\n<body>\n  <main id=\"main\">\n\n    <h1 id=\"title\">Alan Turing</h1>\n\n    <figure id=\"img-div\">\n      <img\n        id=\"image\"\n        src=\"https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg\"\n        alt=\"Alan Turing\"\n      >\n\n      <figcaption id=\"img-caption\">\n        Alan Turing, matemático e pioneiro da ciência da computação.\n      </figcaption>\n    </figure>\n\n    <div id=\"tribute-info\">\n      Alan Turing foi um matemático britânico conhecido por suas importantes contribuições para a computação, criptografia e inteligência artificial.\n    </div>\n\n    <a\n      id=\"tribute-link\"\n      href=\"https://en.wikipedia.org/wiki/Alan_Turing\"\n      target=\"_blank\"\n    >\n      Saiba mais sobre Alan Turing\n    </a>\n\n  </main>\n</body>\n</html>"
        },
        {
          "name": "styles.css",
          "language": "css",
          "code": "#image {\n  display: block;\n  max-width: 100%;\n  height: auto;\n  margin: 0 auto;\n}"
        }
      ]
    },
    {
      "title": "A Factorial Calculator",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 288,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "let num = 5;\n\nfunction factorialCalculator(number) {\n  let result = 1;\n\n  for (let i = 1; i <= number; i++) {\n    result *= i;\n  }\n\n  return result;\n}\n\nlet factorial = factorialCalculator(num);\nlet resultMsg = `Factorial of ${num} is ${factorial}`;\n\nconsole.log(resultMsg);",
      "path": "Front-End Development Libraries/JavaScript/a-factorial-calculator.js",
      "files": [
        {
          "name": "a-factorial-calculator.js",
          "language": "javascript",
          "code": "let num = 5;\n\nfunction factorialCalculator(number) {\n  let result = 1;\n\n  for (let i = 1; i <= number; i++) {\n    result *= i;\n  }\n\n  return result;\n}\n\nlet factorial = factorialCalculator(num);\nlet resultMsg = `Factorial of ${num} is ${factorial}`;\n\nconsole.log(resultMsg);"
        }
      ]
    },
    {
      "title": "Build An Artifact Provenance Auditor",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 2201,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const collection = {\n  101: {\n    title: 'Golden Mask',\n    category: 'Ceremonial',\n    curator: {\n      id: 201,\n      name: 'Earl Sinclair',\n    },\n    locations: [\n      { gallery: 'Hall A', year: 2020 },\n      { gallery: 'Hall C', year: 2024 },\n    ],\n    tags: ['gold', 'egypt'],\n    onDisplay: true,\n  },\n  102: {\n    title: 'Bronze Tablet',\n    category: 'Inscription',\n    curator: {\n      id: 202,\n      name: 'Robert Sinclair',\n    },\n    locations: [{ gallery: 'Archive Wing', year: 2019 }],\n    tags: ['bronze', 'writing'],\n    onDisplay: false,\n  },\n};\n\nconsole.log(collection[101].title);\nconsole.log(collection[101].curator.name);\n\nfunction getArtifactTitle(id) {\n  const artifact = collection[id];\n  return artifact ? artifact.title : 'Artifact not found';\n}\n\nconsole.log(getArtifactTitle(102));\n\nfunction addTag(id, tag) {\n  const artifact = collection[id];\n  if (artifact && !artifact.tags.includes(tag)) {\n    artifact.tags.push(tag);\n  }\n}\n\naddTag(101, 'royal');\nconsole.log(collection[101].tags);\n\nfunction moveArtifact(id, gallery, year) {\n  const artifact = collection[id];\n  if (artifact) {\n    artifact.locations.push({ gallery, year });\n  }\n}\n\nmoveArtifact(102, 'Hall B', 2026);\nconsole.log(collection[102].locations);\n\nfunction toggleDisplayStatus(id) {\n  const artifact = collection[id];\n  if (artifact) {\n    artifact.onDisplay = !artifact.onDisplay;\n  }\n}\n\nconsole.log(collection[102].onDisplay);\ntoggleDisplayStatus(102);\nconsole.log(collection[102].onDisplay);\n\nfunction updateCurator(id, name) {\n  const artifact = collection[id];\n  if (artifact) {\n    artifact.curator.name = name;\n  }\n}\n\nupdateCurator(101, 'Fran Sinclair');\nconsole.log(collection[101].curator.name);\n\nfunction buildSummary(id) {\n  const artifact = collection[id];\n  if (!artifact) {\n    return 'Artifact not found';\n  }\n  const currentLocation = artifact.locations[artifact.locations.length - 1];\n  return `${artifact.title}\nCategory: ${artifact.category}\nCurator: ${artifact.curator.name}\nCurrent Gallery: ${currentLocation.gallery}\nOn Display: ${artifact.onDisplay}`;\n}\n\nconsole.log(buildSummary(101));\n",
      "path": "Front-End Development Libraries/JavaScript/build an-artifact-provenance-auditor.js",
      "files": [
        {
          "name": "build an-artifact-provenance-auditor.js",
          "language": "javascript",
          "code": "const collection = {\n  101: {\n    title: 'Golden Mask',\n    category: 'Ceremonial',\n    curator: {\n      id: 201,\n      name: 'Earl Sinclair',\n    },\n    locations: [\n      { gallery: 'Hall A', year: 2020 },\n      { gallery: 'Hall C', year: 2024 },\n    ],\n    tags: ['gold', 'egypt'],\n    onDisplay: true,\n  },\n  102: {\n    title: 'Bronze Tablet',\n    category: 'Inscription',\n    curator: {\n      id: 202,\n      name: 'Robert Sinclair',\n    },\n    locations: [{ gallery: 'Archive Wing', year: 2019 }],\n    tags: ['bronze', 'writing'],\n    onDisplay: false,\n  },\n};\n\nconsole.log(collection[101].title);\nconsole.log(collection[101].curator.name);\n\nfunction getArtifactTitle(id) {\n  const artifact = collection[id];\n  return artifact ? artifact.title : 'Artifact not found';\n}\n\nconsole.log(getArtifactTitle(102));\n\nfunction addTag(id, tag) {\n  const artifact = collection[id];\n  if (artifact && !artifact.tags.includes(tag)) {\n    artifact.tags.push(tag);\n  }\n}\n\naddTag(101, 'royal');\nconsole.log(collection[101].tags);\n\nfunction moveArtifact(id, gallery, year) {\n  const artifact = collection[id];\n  if (artifact) {\n    artifact.locations.push({ gallery, year });\n  }\n}\n\nmoveArtifact(102, 'Hall B', 2026);\nconsole.log(collection[102].locations);\n\nfunction toggleDisplayStatus(id) {\n  const artifact = collection[id];\n  if (artifact) {\n    artifact.onDisplay = !artifact.onDisplay;\n  }\n}\n\nconsole.log(collection[102].onDisplay);\ntoggleDisplayStatus(102);\nconsole.log(collection[102].onDisplay);\n\nfunction updateCurator(id, name) {\n  const artifact = collection[id];\n  if (artifact) {\n    artifact.curator.name = name;\n  }\n}\n\nupdateCurator(101, 'Fran Sinclair');\nconsole.log(collection[101].curator.name);\n\nfunction buildSummary(id) {\n  const artifact = collection[id];\n  if (!artifact) {\n    return 'Artifact not found';\n  }\n  const currentLocation = artifact.locations[artifact.locations.length - 1];\n  return `${artifact.title}\nCategory: ${artifact.category}\nCurator: ${artifact.curator.name}\nCurrent Gallery: ${currentLocation.gallery}\nOn Display: ${artifact.onDisplay}`;\n}\n\nconsole.log(buildSummary(101));\n"
        }
      ]
    },
    {
      "title": "Build A Calculator",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 869,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function calculateSum(num1, num2) {\n  return num1 + num2;\n}\n\nconsole.log(calculateSum(2, 5));\nconsole.log(calculateSum(10, 10));\nconsole.log(calculateSum(5, 5));\n\nfunction calculateDifference(num1, num2) {\n  return num1 - num2;\n}\n\nconsole.log(calculateDifference(22, 5));\nconsole.log(calculateDifference(12, 1));\nconsole.log(calculateDifference(17, 9));\n\nfunction calculateProduct(num1, num2) {\n  return num1 * num2;\n}\n\nconsole.log(calculateProduct(13, 5));\n\nfunction calculateQuotient(num1, num2) {\n  return num2 === 0 ? \"Error: Division by zero\" : num1 / num2;\n}\n\nconsole.log(calculateQuotient(7, 11));\nconsole.log(calculateQuotient(3, 0));\n\nfunction calculateSquare(num) {\n  return num ** 2;\n}\n\nconsole.log(calculateSquare(2));\nconsole.log(calculateSquare(9));\n\nfunction calculateSquareRoot(num) {\n  return Math.sqrt(num);\n}\n\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-calculator.js",
      "files": [
        {
          "name": "build-a-calculator.js",
          "language": "javascript",
          "code": "function calculateSum(num1, num2) {\n  return num1 + num2;\n}\n\nconsole.log(calculateSum(2, 5));\nconsole.log(calculateSum(10, 10));\nconsole.log(calculateSum(5, 5));\n\nfunction calculateDifference(num1, num2) {\n  return num1 - num2;\n}\n\nconsole.log(calculateDifference(22, 5));\nconsole.log(calculateDifference(12, 1));\nconsole.log(calculateDifference(17, 9));\n\nfunction calculateProduct(num1, num2) {\n  return num1 * num2;\n}\n\nconsole.log(calculateProduct(13, 5));\n\nfunction calculateQuotient(num1, num2) {\n  return num2 === 0 ? \"Error: Division by zero\" : num1 / num2;\n}\n\nconsole.log(calculateQuotient(7, 11));\nconsole.log(calculateQuotient(3, 0));\n\nfunction calculateSquare(num) {\n  return num ** 2;\n}\n\nconsole.log(calculateSquare(2));\nconsole.log(calculateSquare(9));\n\nfunction calculateSquareRoot(num) {\n  return Math.sqrt(num);\n}\n\n"
        }
      ]
    },
    {
      "title": "Build A Campus Directory Normalizer",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 5165,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const rawData = {\n  \"Computer Science\": {\n    Dept_code: \"CSE\",\n    programs: [\n      {\n        id: \"CSE101\",\n        name: \"Database Management System\",\n        room: \"405\",\n        instructors: [\n          { id: \"INS001\", name: \"Alejandro\", email: \"alejandro@example.com\", officeHours: \"Sun-Tue 10AM-12PM\" },\n          { id: \"INS002\", name: \"Kenji\", officeHours: null },\n        ],\n      },\n      {\n        id: \"CSE102\",\n        name: \"Data Structures\",\n        room: null,\n        instructors: [\n          { id: \"INS003\", name: \"Fatima\", email: \"fatima@example.com\", officeHours: \"Mon-Wed 10AM-2PM\" },\n        ],\n      },\n      {\n        id: \"CSE103\",\n        name: \"Operating Systems\",\n        room: \"401\",\n        instructors: [\n          { id: \"INS005\", name: \"Wei\", email: \"wei@example.com\", officeHours: \"Thu 1PM-3PM\" },\n        ],\n      },\n    ],\n  },\n  \"Business Administration\": {\n    Dept_code: \"BBA\",\n    programs: [\n      {\n        id: \"BBA101\",\n        name: \"Financial Accounting\",\n        room: \"201\",\n        instructors: [{ id: \"INS004\", name: \"Sofia\", email: \"sofia@example.com\" }],\n      },\n      {\n        id: \"BBA102\",\n        name: \"Marketing Management\",\n        room: \"204\",\n        instructors: [\n          { id: \"INS006\", name: \"Robin\", email: \"robin@example.com\", officeHours: \"Tue-Thu 9AM-11AM\" },\n        ],\n      },\n      {\n        id: \"BBA103\",\n        name: \"Business Law\",\n        room: \"203\",\n        instructors: [\n          { id: \"INS007\", name: \"Priya\", email: \"priya@example.com\", officeHours: \"Mon 2PM-4PM\" },\n        ],\n      },\n    ],\n  },\n};\n\n\nfunction normalizeDirectory(rawData) {\n  const departmentsById = {};\n  const programsById = {};\n  const instructorsById = {};\n  const instructorsByEmail = {};\n\n  const departmentEntries = Object.entries(rawData);\n\n  for (let i = 0; i < departmentEntries.length; i++) {\n\n    const [departmentName, departmentData] = departmentEntries[i];\n\n    const departmentId = departmentData.Dept_code || `dept-${i + 1}`;\n\n    departmentsById[departmentId] = {\n      id: departmentId,\n      code: departmentData.Dept_code,\n      name: departmentName,\n      programIds: [],\n    };\n\n    for (let j = 0; j < departmentData.programs.length; j++) {\n      const program = departmentData.programs[j];\n\n      programsById[program.id] = {\n        ...program,\n        departmentId,\n      };\n\n      departmentsById[departmentId].programIds.push(program.id);\n      for (let k = 0; k < program.instructors.length; k++) {\n        const instructor = program.instructors[k];\n\n        instructorsById[instructor.id] = {\n          ...instructor,\n          programId: program.id,\n          departmentId,\n        };\n\n        if (instructor.email) {\n          instructorsByEmail[instructor.email] = instructor.id;\n        }\n      }\n    }\n  }\n\n  return {\n    departmentsById,\n    programsById,\n    instructorsById,\n    instructorsByEmail,\n  };\n}\n\nconst normalizedData = normalizeDirectory(rawData);\n\n\nfunction getInstructorByEmail(email, normalizedData) {\n  const instructorId = normalizedData.instructorsByEmail[email];\n\n  if (!instructorId) {\n    return \"Instructor not found\";\n  }\n\n  const instructor = normalizedData.instructorsById[instructorId];\n  const department = normalizedData.departmentsById[instructor.departmentId];\n\n  return {\n    name: instructor.name ?? \"Unknown Instructor\",\n    officeHours: instructor.officeHours ?? \"Not Available\",\n    department: department.name ?? \"Unknown Department\",\n  };\n}\n\n\nfunction listRoomsByBuilding(buildingCode, normalizedData) {\n\n  const programValues = Object.values(normalizedData.programsById);\n  const rooms = [];\n\n  for (let i = 0; i < programValues.length; i++) {\n    const program = programValues[i];\n    const department = normalizedData.departmentsById[program.departmentId];\n\n    if (department.code === buildingCode && program.room != null) {\n      rooms.push(program.room);\n    }\n  }\n\n  rooms.sort();\n  return rooms;\n}\n\n\nfunction renderDirectorySummary(normalizedData) {\n  const departments = Object.keys(normalizedData.departmentsById).length;\n  const programs = Object.keys(normalizedData.programsById).length;\n  const instructors = Object.keys(normalizedData.instructorsById).length;\n\n  const instructorValues = Object.values(normalizedData.instructorsById);\n  let missingOfficeHours = 0;\n\n  for (let i = 0; i < instructorValues.length; i++) {\n    if (instructorValues[i].officeHours == null) {\n      missingOfficeHours++;\n    }\n  }\n\n  const programValues = Object.values(normalizedData.programsById);\n  let programsWithoutRooms = 0;\n\n  for (let i = 0; i < programValues.length; i++) {\n    if (programValues[i].room === null) {\n      programsWithoutRooms++;\n    }\n  }\n\n  return `\nCampus Directory Summary\n------------------------\nDepartments: ${departments}\nPrograms: ${programs}\nInstructors: ${instructors}\nMissing Office Hours: ${missingOfficeHours}\nPrograms Without Rooms: ${programsWithoutRooms}\n`;\n}\n\nconsole.log(renderDirectorySummary(normalizedData));",
      "path": "Front-End Development Libraries/JavaScript/build-a-campus-directory-normalizer.js",
      "files": [
        {
          "name": "build-a-campus-directory-normalizer.js",
          "language": "javascript",
          "code": "const rawData = {\n  \"Computer Science\": {\n    Dept_code: \"CSE\",\n    programs: [\n      {\n        id: \"CSE101\",\n        name: \"Database Management System\",\n        room: \"405\",\n        instructors: [\n          { id: \"INS001\", name: \"Alejandro\", email: \"alejandro@example.com\", officeHours: \"Sun-Tue 10AM-12PM\" },\n          { id: \"INS002\", name: \"Kenji\", officeHours: null },\n        ],\n      },\n      {\n        id: \"CSE102\",\n        name: \"Data Structures\",\n        room: null,\n        instructors: [\n          { id: \"INS003\", name: \"Fatima\", email: \"fatima@example.com\", officeHours: \"Mon-Wed 10AM-2PM\" },\n        ],\n      },\n      {\n        id: \"CSE103\",\n        name: \"Operating Systems\",\n        room: \"401\",\n        instructors: [\n          { id: \"INS005\", name: \"Wei\", email: \"wei@example.com\", officeHours: \"Thu 1PM-3PM\" },\n        ],\n      },\n    ],\n  },\n  \"Business Administration\": {\n    Dept_code: \"BBA\",\n    programs: [\n      {\n        id: \"BBA101\",\n        name: \"Financial Accounting\",\n        room: \"201\",\n        instructors: [{ id: \"INS004\", name: \"Sofia\", email: \"sofia@example.com\" }],\n      },\n      {\n        id: \"BBA102\",\n        name: \"Marketing Management\",\n        room: \"204\",\n        instructors: [\n          { id: \"INS006\", name: \"Robin\", email: \"robin@example.com\", officeHours: \"Tue-Thu 9AM-11AM\" },\n        ],\n      },\n      {\n        id: \"BBA103\",\n        name: \"Business Law\",\n        room: \"203\",\n        instructors: [\n          { id: \"INS007\", name: \"Priya\", email: \"priya@example.com\", officeHours: \"Mon 2PM-4PM\" },\n        ],\n      },\n    ],\n  },\n};\n\n\nfunction normalizeDirectory(rawData) {\n  const departmentsById = {};\n  const programsById = {};\n  const instructorsById = {};\n  const instructorsByEmail = {};\n\n  const departmentEntries = Object.entries(rawData);\n\n  for (let i = 0; i < departmentEntries.length; i++) {\n\n    const [departmentName, departmentData] = departmentEntries[i];\n\n    const departmentId = departmentData.Dept_code || `dept-${i + 1}`;\n\n    departmentsById[departmentId] = {\n      id: departmentId,\n      code: departmentData.Dept_code,\n      name: departmentName,\n      programIds: [],\n    };\n\n    for (let j = 0; j < departmentData.programs.length; j++) {\n      const program = departmentData.programs[j];\n\n      programsById[program.id] = {\n        ...program,\n        departmentId,\n      };\n\n      departmentsById[departmentId].programIds.push(program.id);\n      for (let k = 0; k < program.instructors.length; k++) {\n        const instructor = program.instructors[k];\n\n        instructorsById[instructor.id] = {\n          ...instructor,\n          programId: program.id,\n          departmentId,\n        };\n\n        if (instructor.email) {\n          instructorsByEmail[instructor.email] = instructor.id;\n        }\n      }\n    }\n  }\n\n  return {\n    departmentsById,\n    programsById,\n    instructorsById,\n    instructorsByEmail,\n  };\n}\n\nconst normalizedData = normalizeDirectory(rawData);\n\n\nfunction getInstructorByEmail(email, normalizedData) {\n  const instructorId = normalizedData.instructorsByEmail[email];\n\n  if (!instructorId) {\n    return \"Instructor not found\";\n  }\n\n  const instructor = normalizedData.instructorsById[instructorId];\n  const department = normalizedData.departmentsById[instructor.departmentId];\n\n  return {\n    name: instructor.name ?? \"Unknown Instructor\",\n    officeHours: instructor.officeHours ?? \"Not Available\",\n    department: department.name ?? \"Unknown Department\",\n  };\n}\n\n\nfunction listRoomsByBuilding(buildingCode, normalizedData) {\n\n  const programValues = Object.values(normalizedData.programsById);\n  const rooms = [];\n\n  for (let i = 0; i < programValues.length; i++) {\n    const program = programValues[i];\n    const department = normalizedData.departmentsById[program.departmentId];\n\n    if (department.code === buildingCode && program.room != null) {\n      rooms.push(program.room);\n    }\n  }\n\n  rooms.sort();\n  return rooms;\n}\n\n\nfunction renderDirectorySummary(normalizedData) {\n  const departments = Object.keys(normalizedData.departmentsById).length;\n  const programs = Object.keys(normalizedData.programsById).length;\n  const instructors = Object.keys(normalizedData.instructorsById).length;\n\n  const instructorValues = Object.values(normalizedData.instructorsById);\n  let missingOfficeHours = 0;\n\n  for (let i = 0; i < instructorValues.length; i++) {\n    if (instructorValues[i].officeHours == null) {\n      missingOfficeHours++;\n    }\n  }\n\n  const programValues = Object.values(normalizedData.programsById);\n  let programsWithoutRooms = 0;\n\n  for (let i = 0; i < programValues.length; i++) {\n    if (programValues[i].room === null) {\n      programsWithoutRooms++;\n    }\n  }\n\n  return `\nCampus Directory Summary\n------------------------\nDepartments: ${departments}\nPrograms: ${programs}\nInstructors: ${instructors}\nMissing Office Hours: ${missingOfficeHours}\nPrograms Without Rooms: ${programsWithoutRooms}\n`;\n}\n\nconsole.log(renderDirectorySummary(normalizedData));"
        }
      ]
    },
    {
      "title": "Build A Cargo Manifest Validator",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 2003,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function normalizeUnits(manifest) {\n  return {\n    ...manifest,\n    weight: manifest.unit === 'lb' ? manifest.weight * 0.45 : manifest.weight,\n    unit: 'kg',\n  };\n}\n\nfunction validateManifest(manifest) {\n  const errors = {};\n\n  if (!('containerId' in manifest)) {\n    errors.containerId = 'Missing';\n  } else if (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0) {\n    errors.containerId = 'Invalid';\n  }\n\n  if (!('destination' in manifest)) {\n    errors.destination = 'Missing';\n  } else if (typeof manifest.destination !== 'string' || manifest.destination.trim() === '') {\n    errors.destination = 'Invalid';\n  }\n\n  if (!('weight' in manifest)) {\n    errors.weight = 'Missing';\n  } else if (\n    typeof manifest.weight !== 'number' ||\n    Number.isNaN(manifest.weight) ||\n    !Number.isFinite(manifest.weight) ||\n    manifest.weight <= 0\n  ) {\n    errors.weight = 'Invalid';\n  }\n\n  if (!('unit' in manifest)) {\n    errors.unit = 'Missing';\n  } else if (manifest.unit !== 'kg' && manifest.unit !== 'lb') {\n    errors.unit = 'Invalid';\n  }\n\n  if (!('hazmat' in manifest)) {\n    errors.hazmat = 'Missing';\n  } else if (typeof manifest.hazmat !== 'boolean') {\n    errors.hazmat = 'Invalid';\n  }\n\n  return errors;\n}\n\nfunction processManifest(manifest) {\n  const errors = validateManifest(manifest);\n\n  if (Object.keys(errors).length > 0) {\n    console.log(`Validation error: ${manifest.containerId}`);\n    console.log(errors);\n    return;\n  }\n\n  console.log(`Validation success: ${manifest.containerId}`);\n\n  const normalizedManifest = normalizeUnits(manifest);\n  // Display the normalized manifest\n  console.log('Normalized Manifest:');\n  console.log(`Total weight: ${normalizedManifest.weight} kg`);\n  console.log(`Hazardous material: ${normalizedManifest.hazmat ? 'Yes' : 'No'}`);\n  console.log(`Destination: ${normalizedManifest.destination}`);\n  console.log(`Container ID: ${normalizedManifest.containerId}`);\n}\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-cargo-manifest-validator.js",
      "files": [
        {
          "name": "build-a-cargo-manifest-validator.js",
          "language": "javascript",
          "code": "function normalizeUnits(manifest) {\n  return {\n    ...manifest,\n    weight: manifest.unit === 'lb' ? manifest.weight * 0.45 : manifest.weight,\n    unit: 'kg',\n  };\n}\n\nfunction validateManifest(manifest) {\n  const errors = {};\n\n  if (!('containerId' in manifest)) {\n    errors.containerId = 'Missing';\n  } else if (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0) {\n    errors.containerId = 'Invalid';\n  }\n\n  if (!('destination' in manifest)) {\n    errors.destination = 'Missing';\n  } else if (typeof manifest.destination !== 'string' || manifest.destination.trim() === '') {\n    errors.destination = 'Invalid';\n  }\n\n  if (!('weight' in manifest)) {\n    errors.weight = 'Missing';\n  } else if (\n    typeof manifest.weight !== 'number' ||\n    Number.isNaN(manifest.weight) ||\n    !Number.isFinite(manifest.weight) ||\n    manifest.weight <= 0\n  ) {\n    errors.weight = 'Invalid';\n  }\n\n  if (!('unit' in manifest)) {\n    errors.unit = 'Missing';\n  } else if (manifest.unit !== 'kg' && manifest.unit !== 'lb') {\n    errors.unit = 'Invalid';\n  }\n\n  if (!('hazmat' in manifest)) {\n    errors.hazmat = 'Missing';\n  } else if (typeof manifest.hazmat !== 'boolean') {\n    errors.hazmat = 'Invalid';\n  }\n\n  return errors;\n}\n\nfunction processManifest(manifest) {\n  const errors = validateManifest(manifest);\n\n  if (Object.keys(errors).length > 0) {\n    console.log(`Validation error: ${manifest.containerId}`);\n    console.log(errors);\n    return;\n  }\n\n  console.log(`Validation success: ${manifest.containerId}`);\n\n  const normalizedManifest = normalizeUnits(manifest);\n  // Display the normalized manifest\n  console.log('Normalized Manifest:');\n  console.log(`Total weight: ${normalizedManifest.weight} kg`);\n  console.log(`Hazardous material: ${normalizedManifest.hazmat ? 'Yes' : 'No'}`);\n  console.log(`Destination: ${normalizedManifest.destination}`);\n  console.log(`Container ID: ${normalizedManifest.containerId}`);\n}\n"
        }
      ]
    },
    {
      "title": "Build A Celsius To Fahrenheit Converter Instructions",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 309,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "// This function converts a temperature from Celsius to Fahrenheit\nfunction convertCtoF(celsius) {\n  return (celsius * 9) / 5 + 32;\n}\n// Test cases\nconsole.log(convertCtoF(0));\nconsole.log(convertCtoF(-30));\nconsole.log(convertCtoF(-10));\nconsole.log(convertCtoF(20));\nconsole.log(convertCtoF(86));\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-celsius-to-fahrenheit-converter-instructions.js",
      "files": [
        {
          "name": "build-a-celsius-to-fahrenheit-converter-instructions.js",
          "language": "javascript",
          "code": "// This function converts a temperature from Celsius to Fahrenheit\nfunction convertCtoF(celsius) {\n  return (celsius * 9) / 5 + 32;\n}\n// Test cases\nconsole.log(convertCtoF(0));\nconsole.log(convertCtoF(-30));\nconsole.log(convertCtoF(-10));\nconsole.log(convertCtoF(20));\nconsole.log(convertCtoF(86));\n"
        }
      ]
    },
    {
      "title": "Build A Confirm Ending Tool",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 793,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "// Build a confirm ending tool\nfunction confirmEnding(str, target) {\n  return str.slice(-target.length) === target;\n}\n// Test the function\nconsole.log(confirmEnding('Bastian', 'n')); // true\nconsole.log(confirmEnding('Congratulation', 'on')); // true\nconsole.log(confirmEnding('Connor', 'n')); // false\nconsole.log(\n  confirmEnding(\n    'Walking on water and developing software from a specification are easy if both are frozen',\n    'specification',\n  ),\n); // false\nconsole.log(confirmEnding('He has to give me a new name', 'name')); // true\nconsole.log(confirmEnding('Open sesame', 'same')); // true\nconsole.log(confirmEnding('Open sesame', 'pen')); // false\nconsole.log(confirmEnding('Open sesame', '')); // true\nconsole.log(confirmEnding('Open sesame', ' ')); // false\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-confirm-ending-tool.js",
      "files": [
        {
          "name": "build-a-confirm-ending-tool.js",
          "language": "javascript",
          "code": "// Build a confirm ending tool\nfunction confirmEnding(str, target) {\n  return str.slice(-target.length) === target;\n}\n// Test the function\nconsole.log(confirmEnding('Bastian', 'n')); // true\nconsole.log(confirmEnding('Congratulation', 'on')); // true\nconsole.log(confirmEnding('Connor', 'n')); // false\nconsole.log(\n  confirmEnding(\n    'Walking on water and developing software from a specification are easy if both are frozen',\n    'specification',\n  ),\n); // false\nconsole.log(confirmEnding('He has to give me a new name', 'name')); // true\nconsole.log(confirmEnding('Open sesame', 'same')); // true\nconsole.log(confirmEnding('Open sesame', 'pen')); // false\nconsole.log(confirmEnding('Open sesame', '')); // true\nconsole.log(confirmEnding('Open sesame', ' ')); // false\n"
        }
      ]
    },
    {
      "title": "Build A Device Loan Ledger",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1945,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "\nfunction serializeLedger(ledger) {\n  return JSON.stringify(ledger);\n}\n\nfunction loadLedger(json) {\n  return JSON.parse(json);\n}\n\nfunction checkoutDevice(ledger, assetTag, borrower) {\n  const newLedger = loadLedger(serializeLedger(ledger));\n\n  if (!Object.hasOwn(newLedger, assetTag)) {\n    return {\n      ledger: newLedger,\n      message: `Device ${assetTag} not found.`\n    };\n  }\n\n  if (newLedger[assetTag].status === \"CheckedOut\") {\n    return {\n      ledger: newLedger,\n      message: `Device ${assetTag} is already checked out.`\n    };\n  }\n\n  newLedger[assetTag].borrower.name = borrower.name;\n  newLedger[assetTag].borrower.email = borrower.email;\n  newLedger[assetTag].status = \"CheckedOut\";\n\n  return {\n    ledger: newLedger,\n    message: `Device ${assetTag} checked out to ${borrower.name}.`\n  };\n}\n\nfunction checkinDevice(ledger, assetTag) {\n  const newLedger = loadLedger(serializeLedger(ledger));\n\n  if (!Object.hasOwn(newLedger, assetTag)) {\n    return {\n      ledger: newLedger,\n      message: `Device ${assetTag} not found.`\n    };\n  }\n\n  newLedger[assetTag].borrower.name = \"\";\n  newLedger[assetTag].borrower.email = \"\";\n  newLedger[assetTag].dueDate = \"\";\n  newLedger[assetTag].status = \"CheckedIn\";\n\n  return {\n    ledger: newLedger,\n    message: `Device ${assetTag} checked in successfully.`\n  };\n}\n\nfunction normalizeDate(date) {\n  const [month, day, year] = date.split(\"/\").map(Number);\n\n  return year * 10000 + month * 100 + day;\n}\n\nfunction listOverdueDevices(ledger, today) {\n  const todayValue = normalizeDate(today);\n\n  return Object.values(ledger)\n    .filter(device =>\n      device.status === \"CheckedOut\" &&\n      device.dueDate !== \"\" &&\n      normalizeDate(device.dueDate) < todayValue\n    )\n    .sort((a, b) =>\n      normalizeDate(a.dueDate) - normalizeDate(b.dueDate)\n    );\n}\n\nconsole.log(listOverdueDevices(ledger, \"03/15/2023\"));  ",
      "path": "Front-End Development Libraries/JavaScript/build-a-device-loan-ledger.js",
      "files": [
        {
          "name": "build-a-device-loan-ledger.js",
          "language": "javascript",
          "code": "\nfunction serializeLedger(ledger) {\n  return JSON.stringify(ledger);\n}\n\nfunction loadLedger(json) {\n  return JSON.parse(json);\n}\n\nfunction checkoutDevice(ledger, assetTag, borrower) {\n  const newLedger = loadLedger(serializeLedger(ledger));\n\n  if (!Object.hasOwn(newLedger, assetTag)) {\n    return {\n      ledger: newLedger,\n      message: `Device ${assetTag} not found.`\n    };\n  }\n\n  if (newLedger[assetTag].status === \"CheckedOut\") {\n    return {\n      ledger: newLedger,\n      message: `Device ${assetTag} is already checked out.`\n    };\n  }\n\n  newLedger[assetTag].borrower.name = borrower.name;\n  newLedger[assetTag].borrower.email = borrower.email;\n  newLedger[assetTag].status = \"CheckedOut\";\n\n  return {\n    ledger: newLedger,\n    message: `Device ${assetTag} checked out to ${borrower.name}.`\n  };\n}\n\nfunction checkinDevice(ledger, assetTag) {\n  const newLedger = loadLedger(serializeLedger(ledger));\n\n  if (!Object.hasOwn(newLedger, assetTag)) {\n    return {\n      ledger: newLedger,\n      message: `Device ${assetTag} not found.`\n    };\n  }\n\n  newLedger[assetTag].borrower.name = \"\";\n  newLedger[assetTag].borrower.email = \"\";\n  newLedger[assetTag].dueDate = \"\";\n  newLedger[assetTag].status = \"CheckedIn\";\n\n  return {\n    ledger: newLedger,\n    message: `Device ${assetTag} checked in successfully.`\n  };\n}\n\nfunction normalizeDate(date) {\n  const [month, day, year] = date.split(\"/\").map(Number);\n\n  return year * 10000 + month * 100 + day;\n}\n\nfunction listOverdueDevices(ledger, today) {\n  const todayValue = normalizeDate(today);\n\n  return Object.values(ledger)\n    .filter(device =>\n      device.status === \"CheckedOut\" &&\n      device.dueDate !== \"\" &&\n      normalizeDate(device.dueDate) < todayValue\n    )\n    .sort((a, b) =>\n      normalizeDate(a.dueDate) - normalizeDate(b.dueDate)\n    );\n}\n\nconsole.log(listOverdueDevices(ledger, \"03/15/2023\"));  "
        }
      ]
    },
    {
      "title": "Build A Email Masker",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 272,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "let email = \"apple.pie@example.com\";\n\nfunction maskEmail(email) {\n  const [name, domain] = email.split(\"@\");\n  const maskedName = name[0] + \"*\".repeat(name.length - 2) + name[name.length - 1];\n  return maskedName + \"@\" + domain;\n}\n\nconsole.log(maskEmail(email));\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-email-masker.js",
      "files": [
        {
          "name": "build-a-email-masker.js",
          "language": "javascript",
          "code": "let email = \"apple.pie@example.com\";\n\nfunction maskEmail(email) {\n  const [name, domain] = email.split(\"@\");\n  const maskedName = name[0] + \"*\".repeat(name.length - 2) + name[name.length - 1];\n  return maskedName + \"@\" + domain;\n}\n\nconsole.log(maskEmail(email));\n"
        }
      ]
    },
    {
      "title": "Build A Festival Crowd Flow Simulator",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 2575,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const morningGates = [\n  { id: \"North\", capacity: 5, queue: [3, 6, 2, 4] },\n  { id: \"East\", capacity: 3, queue: [2, 4, 3, 5] },\n  { id: \"South\", capacity: 4, queue: [1, 2, 3, 1] },\n  { id: \"West\", capacity: 2, queue: [4, 1, 2, 3] },\n];\n\nconst nightGates = [\n  { id: \"North\", capacity: 4, queue: [6, 2, 5, 1] },\n  { id: \"East\", capacity: 2, queue: [3, 3, 4, 2] },\n  { id: \"South\", capacity: 5, queue: [2, 1, 2, 3] },\n  { id: \"West\", capacity: 3, queue: [5, 2, 1, 4] },\n];\n\nfunction initializeThroughput(gates) {\n  const summary = {};\n  for (const gate of gates) {\n    summary[gate.id] = 0;\n  };\n  return summary;\n}\n\nfunction processGateFlow(gate, tickIndex) {\n  let currentTickQueue = gate.queue[tickIndex];\n  let processed = 0;\n  while (currentTickQueue > 0 && processed < gate.capacity) {\n    currentTickQueue--;\n    processed++;\n  }\n  return {\n    processed: processed,\n    overflow: currentTickQueue\n  };\n}\n\nfunction rerouteOverflow(gates, currentGate, tickIndex, overflowAmount) {\n  const currentIndex = gates.indexOf(currentGate);\n  const nextGateIndex = (currentIndex + 1) % gates.length;\n  gates[nextGateIndex].queue[tickIndex] += overflowAmount;\n  console.log(\n    overflowAmount + \" attendees rerouted to \" +\n    gates[nextGateIndex].id\n  );\n}\n\nfunction handleGateAtTick(gates, gate, tickIndex, throughputSummary) {\n  console.log(\"\\nProcessing \" + gate.id + \"...\");\n  console.log(\n    gate.queue[tickIndex] + \" attendees arriving.\"\n  );\n  const result = processGateFlow(gate, tickIndex);\n  throughputSummary[gate.id] += result.processed;\n  if (result.overflow > 0) {\n    console.log(\n      \"Overflow of \" + result.overflow +\n      \" attendees. Rerouting...\"\n    );\n    rerouteOverflow(gates, gate, tickIndex, result.overflow);\n  }\n}\n\nfunction printSummary(summary) {\n  console.log(\"\\nThroughput Summary\");\n  for (const gateId in summary) {\n    console.log(\n      gateId + \": \" + summary[gateId] +\n      \" attendees processed\"\n    );\n  }\n}\n\nfunction simulateFestival(gates, timeBlock) {\n  console.log(\"\\n\" + timeBlock + \" Simulation\");\n  const throughputSummary = initializeThroughput(gates);\n  const maxTicks = gates[0].queue.length;\n  let tickIndex = 0;\n  while (tickIndex < maxTicks) {\n    console.log(\"\\nTick \" + (tickIndex + 1));\n    for (const gate of gates) {\n      handleGateAtTick(gates, gate, tickIndex, throughputSummary);\n    }\n    tickIndex++;\n  }\n  printSummary(throughputSummary);\n}\n\nsimulateFestival(morningGates, \"Morning\");\nsimulateFestival(nightGates, \"Night\");",
      "path": "Front-End Development Libraries/JavaScript/build-a-festival-crowd-flow-simulator.js",
      "files": [
        {
          "name": "build-a-festival-crowd-flow-simulator.js",
          "language": "javascript",
          "code": "const morningGates = [\n  { id: \"North\", capacity: 5, queue: [3, 6, 2, 4] },\n  { id: \"East\", capacity: 3, queue: [2, 4, 3, 5] },\n  { id: \"South\", capacity: 4, queue: [1, 2, 3, 1] },\n  { id: \"West\", capacity: 2, queue: [4, 1, 2, 3] },\n];\n\nconst nightGates = [\n  { id: \"North\", capacity: 4, queue: [6, 2, 5, 1] },\n  { id: \"East\", capacity: 2, queue: [3, 3, 4, 2] },\n  { id: \"South\", capacity: 5, queue: [2, 1, 2, 3] },\n  { id: \"West\", capacity: 3, queue: [5, 2, 1, 4] },\n];\n\nfunction initializeThroughput(gates) {\n  const summary = {};\n  for (const gate of gates) {\n    summary[gate.id] = 0;\n  };\n  return summary;\n}\n\nfunction processGateFlow(gate, tickIndex) {\n  let currentTickQueue = gate.queue[tickIndex];\n  let processed = 0;\n  while (currentTickQueue > 0 && processed < gate.capacity) {\n    currentTickQueue--;\n    processed++;\n  }\n  return {\n    processed: processed,\n    overflow: currentTickQueue\n  };\n}\n\nfunction rerouteOverflow(gates, currentGate, tickIndex, overflowAmount) {\n  const currentIndex = gates.indexOf(currentGate);\n  const nextGateIndex = (currentIndex + 1) % gates.length;\n  gates[nextGateIndex].queue[tickIndex] += overflowAmount;\n  console.log(\n    overflowAmount + \" attendees rerouted to \" +\n    gates[nextGateIndex].id\n  );\n}\n\nfunction handleGateAtTick(gates, gate, tickIndex, throughputSummary) {\n  console.log(\"\\nProcessing \" + gate.id + \"...\");\n  console.log(\n    gate.queue[tickIndex] + \" attendees arriving.\"\n  );\n  const result = processGateFlow(gate, tickIndex);\n  throughputSummary[gate.id] += result.processed;\n  if (result.overflow > 0) {\n    console.log(\n      \"Overflow of \" + result.overflow +\n      \" attendees. Rerouting...\"\n    );\n    rerouteOverflow(gates, gate, tickIndex, result.overflow);\n  }\n}\n\nfunction printSummary(summary) {\n  console.log(\"\\nThroughput Summary\");\n  for (const gateId in summary) {\n    console.log(\n      gateId + \": \" + summary[gateId] +\n      \" attendees processed\"\n    );\n  }\n}\n\nfunction simulateFestival(gates, timeBlock) {\n  console.log(\"\\n\" + timeBlock + \" Simulation\");\n  const throughputSummary = initializeThroughput(gates);\n  const maxTicks = gates[0].queue.length;\n  let tickIndex = 0;\n  while (tickIndex < maxTicks) {\n    console.log(\"\\nTick \" + (tickIndex + 1));\n    for (const gate of gates) {\n      handleGateAtTick(gates, gate, tickIndex, throughputSummary);\n    }\n    tickIndex++;\n  }\n  printSummary(throughputSummary);\n}\n\nsimulateFestival(morningGates, \"Morning\");\nsimulateFestival(nightGates, \"Night\");"
        }
      ]
    },
    {
      "title": "Build A Heritage Library Catalog",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 4495,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const rawCatalogCards = [\n  \"From a Buick 8 | King, Stephen | 2002 | Shelf K7\",\n  \"The Shining | King, Stephen | 1977 | Shelf K1\",\n  \"The Stand | King, Stephen | 1978 | Shelf K2\",\n  \"It | King, Stephen | 1986 | Shelf K3\",\n  \"Misery | King, Stephen | 1987 | Shelf K4\",\n  \"Do Androids Dream of Electric Sheep? | Dick, Philip K. | 1968 | Shelf D5\",\n  \"I, Robot | Asimov, Isaac | 1950 | Shelf A8\",\n  \"Foundation | Asimov, Isaac | 1951 | Shelf A9\",\n  \"Dune | Herbert, Frank | 1965 | Shelf H3\",\n  \"Neuromancer | Gibson, William | 1984 | Shelf G8\",\n  \"Snow Crash | Stephenson, Neal | 1992 | Shelf S6\",\n  \"The Martian | Weir, Andy | 2011 | Shelf W5\",\n  \"Ender's Game | Card, Orson Scott | 1985 | Shelf C2\",\n  \"The Hitchhiker's Guide to the Galaxy | Adams, Douglas | 1979 | Shelf A1\",\n  \"Ready Player One | Cline, Ernest | 2011 | Shelf C7\",\n  \"The Dark Tower: The Gunslinger | King, Stephen | 1982 | Shelf K5\",\n  // edge cases: missing data\n  \"Unknown Title |  | 1975 | Shelf X1\",\n  \"Mysterious Manuscript | Unknown Author |  | Shelf Z9\",\n  \"Ancient Scroll | Anonymous | 850 | \",\n];\n\nfunction parseCard(rawString) {\n  const parts = rawString.split(\"|\");\n  const trimmedParts = [];\n  for (let i = 0; i < parts.length; i++) {\n    trimmedParts.push(parts[i].trim());\n  }\n  const title = trimmedParts[0];\n  const author = trimmedParts[1];\n  const year = trimmedParts[2];\n  const location = trimmedParts[3];\n  return {\n    title: title || \"Unknown\",\n    author: author || \"Unknown\",\n    year: year ? parseInt(year) : \"Unknown\",\n    location: location || \"Unknown\"\n  };\n}\n\nfunction parseCatalog(rawCards) {\n  const catalog = [];\n  for (let i = 0; i < rawCards.length; i++) {\n    catalog.push(parseCard(rawCards[i]));\n  }\n  return catalog;\n}\n\nconst catalog = parseCatalog(rawCatalogCards);\n\nfunction findByAuthor(catalog, author) {\n  const searchTerm = author.toLowerCase();\n  const results = [];\n  for (let i = 0; i < catalog.length; i++) {\n    if (catalog[i].author.toLowerCase().includes(searchTerm)) {\n      results.push(catalog[i]);\n    }\n  }\n  return results;\n}\n\nfunction groupByDecade(catalog) {\n  const grouped = {};\n  for (let i = 0; i < catalog.length; i++) {\n    const book = catalog[i];\n    if (book.year === \"Unknown\") {\n      if (!grouped[\"Unknown\"]) {\n        grouped[\"Unknown\"] = [];\n      }\n      grouped[\"Unknown\"].push(book);\n      continue;\n    }\n    const decade = Math.floor(book.year / 10) * 10;\n    const decadeKey = `${decade}s`;\n    if (!grouped[decadeKey]) {\n      grouped[decadeKey] = [];\n    }\n    grouped[decadeKey].push(book);\n  }\n  return grouped;\n}\n\nconst byDecade = groupByDecade(catalog);\n\nfunction renderEntry(entry) {\n  const title = entry.title || \"Unknown\";\n  const author = entry.author || \"Unknown\";\n  const year = entry.year || \"Unknown\";\n  const location = entry.location || \"Unknown\";\n  return `${\"-\".repeat(25)}\nTitle: ${title}\nAuthor: ${author}\nYear: ${year}\nLocation: ${location}\n${\"-\".repeat(25)}`;\n}\n\nconsole.log(renderEntry(catalog[0]));\n\nfunction validateEntry(entry) {\n  let isValid = true;\n  if (!(\"title\" in entry) || !entry.title || entry.title === \"Unknown\") {\n    isValid = false;\n  }\n  if (!(\"author\" in entry) || !entry.author || entry.author === \"Unknown\") {\n    isValid = false;\n  }\n  if (!(\"year\" in entry) || !entry.year || entry.year === \"Unknown\") {\n    isValid = false;\n  }\n  if (!(\"location\" in entry) || !entry.location || entry.location === \"Unknown\") {\n    isValid = false;\n  }\n  return isValid;\n}\n\nfunction exportToJSON(catalog) {\n  return JSON.stringify(catalog, null, 2);\n}\n\nfunction exportToCSV(catalog) {\n  const header = \"Title,Author,Year,Location\";\n  const rows = [];\n  for (let i = 0; i < catalog.length; i++) {\n    const entry = catalog[i];\n    rows.push(`\"${entry.title}\",\"${entry.author}\",${entry.year},\"${entry.location}\"`);\n  }\n  let csv = header;\n  for (let i = 0; i < rows.length; i++) {\n    csv = csv + \"\\n\" + rows[i];\n  }\n  return csv;\n}\n\nconsole.log(catalog.length);\nconsole.log(Object.keys(byDecade).length);\n\nlet oldestYear = Infinity;\nlet newestYear = 0;\n\nfor (let i = 0; i < catalog.length; i++) {\n  const entry = catalog[i];\n\n  if (entry.year !== \"Unknown\") {\n    if (entry.year < oldestYear) {\n      oldestYear = entry.year;\n    }\n\n    if (entry.year > newestYear) {\n      newestYear = entry.year;\n    }\n  }\n}\n\nconsole.log(oldestYear);\nconsole.log(newestYear);",
      "path": "Front-End Development Libraries/JavaScript/build-a-heritage-library-catalog.js",
      "files": [
        {
          "name": "build-a-heritage-library-catalog.js",
          "language": "javascript",
          "code": "const rawCatalogCards = [\n  \"From a Buick 8 | King, Stephen | 2002 | Shelf K7\",\n  \"The Shining | King, Stephen | 1977 | Shelf K1\",\n  \"The Stand | King, Stephen | 1978 | Shelf K2\",\n  \"It | King, Stephen | 1986 | Shelf K3\",\n  \"Misery | King, Stephen | 1987 | Shelf K4\",\n  \"Do Androids Dream of Electric Sheep? | Dick, Philip K. | 1968 | Shelf D5\",\n  \"I, Robot | Asimov, Isaac | 1950 | Shelf A8\",\n  \"Foundation | Asimov, Isaac | 1951 | Shelf A9\",\n  \"Dune | Herbert, Frank | 1965 | Shelf H3\",\n  \"Neuromancer | Gibson, William | 1984 | Shelf G8\",\n  \"Snow Crash | Stephenson, Neal | 1992 | Shelf S6\",\n  \"The Martian | Weir, Andy | 2011 | Shelf W5\",\n  \"Ender's Game | Card, Orson Scott | 1985 | Shelf C2\",\n  \"The Hitchhiker's Guide to the Galaxy | Adams, Douglas | 1979 | Shelf A1\",\n  \"Ready Player One | Cline, Ernest | 2011 | Shelf C7\",\n  \"The Dark Tower: The Gunslinger | King, Stephen | 1982 | Shelf K5\",\n  // edge cases: missing data\n  \"Unknown Title |  | 1975 | Shelf X1\",\n  \"Mysterious Manuscript | Unknown Author |  | Shelf Z9\",\n  \"Ancient Scroll | Anonymous | 850 | \",\n];\n\nfunction parseCard(rawString) {\n  const parts = rawString.split(\"|\");\n  const trimmedParts = [];\n  for (let i = 0; i < parts.length; i++) {\n    trimmedParts.push(parts[i].trim());\n  }\n  const title = trimmedParts[0];\n  const author = trimmedParts[1];\n  const year = trimmedParts[2];\n  const location = trimmedParts[3];\n  return {\n    title: title || \"Unknown\",\n    author: author || \"Unknown\",\n    year: year ? parseInt(year) : \"Unknown\",\n    location: location || \"Unknown\"\n  };\n}\n\nfunction parseCatalog(rawCards) {\n  const catalog = [];\n  for (let i = 0; i < rawCards.length; i++) {\n    catalog.push(parseCard(rawCards[i]));\n  }\n  return catalog;\n}\n\nconst catalog = parseCatalog(rawCatalogCards);\n\nfunction findByAuthor(catalog, author) {\n  const searchTerm = author.toLowerCase();\n  const results = [];\n  for (let i = 0; i < catalog.length; i++) {\n    if (catalog[i].author.toLowerCase().includes(searchTerm)) {\n      results.push(catalog[i]);\n    }\n  }\n  return results;\n}\n\nfunction groupByDecade(catalog) {\n  const grouped = {};\n  for (let i = 0; i < catalog.length; i++) {\n    const book = catalog[i];\n    if (book.year === \"Unknown\") {\n      if (!grouped[\"Unknown\"]) {\n        grouped[\"Unknown\"] = [];\n      }\n      grouped[\"Unknown\"].push(book);\n      continue;\n    }\n    const decade = Math.floor(book.year / 10) * 10;\n    const decadeKey = `${decade}s`;\n    if (!grouped[decadeKey]) {\n      grouped[decadeKey] = [];\n    }\n    grouped[decadeKey].push(book);\n  }\n  return grouped;\n}\n\nconst byDecade = groupByDecade(catalog);\n\nfunction renderEntry(entry) {\n  const title = entry.title || \"Unknown\";\n  const author = entry.author || \"Unknown\";\n  const year = entry.year || \"Unknown\";\n  const location = entry.location || \"Unknown\";\n  return `${\"-\".repeat(25)}\nTitle: ${title}\nAuthor: ${author}\nYear: ${year}\nLocation: ${location}\n${\"-\".repeat(25)}`;\n}\n\nconsole.log(renderEntry(catalog[0]));\n\nfunction validateEntry(entry) {\n  let isValid = true;\n  if (!(\"title\" in entry) || !entry.title || entry.title === \"Unknown\") {\n    isValid = false;\n  }\n  if (!(\"author\" in entry) || !entry.author || entry.author === \"Unknown\") {\n    isValid = false;\n  }\n  if (!(\"year\" in entry) || !entry.year || entry.year === \"Unknown\") {\n    isValid = false;\n  }\n  if (!(\"location\" in entry) || !entry.location || entry.location === \"Unknown\") {\n    isValid = false;\n  }\n  return isValid;\n}\n\nfunction exportToJSON(catalog) {\n  return JSON.stringify(catalog, null, 2);\n}\n\nfunction exportToCSV(catalog) {\n  const header = \"Title,Author,Year,Location\";\n  const rows = [];\n  for (let i = 0; i < catalog.length; i++) {\n    const entry = catalog[i];\n    rows.push(`\"${entry.title}\",\"${entry.author}\",${entry.year},\"${entry.location}\"`);\n  }\n  let csv = header;\n  for (let i = 0; i < rows.length; i++) {\n    csv = csv + \"\\n\" + rows[i];\n  }\n  return csv;\n}\n\nconsole.log(catalog.length);\nconsole.log(Object.keys(byDecade).length);\n\nlet oldestYear = Infinity;\nlet newestYear = 0;\n\nfor (let i = 0; i < catalog.length; i++) {\n  const entry = catalog[i];\n\n  if (entry.year !== \"Unknown\") {\n    if (entry.year < oldestYear) {\n      oldestYear = entry.year;\n    }\n\n    if (entry.year > newestYear) {\n      newestYear = entry.year;\n    }\n  }\n}\n\nconsole.log(oldestYear);\nconsole.log(newestYear);"
        }
      ]
    },
    {
      "title": "Build A Lanch Picker Program",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1680,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "console.log('Welcome to the Lunch Picker Program!');\nconsole.log(\n  \"You can add, remove, and select lunches from the menu, don't worry, you can always add more!\",\n);\nconsole.log(\"Let's get started!\");\n\nlet lunches = [];\n\nfunction addLunchToEnd(array, lunch) {\n  array.push(lunch);\n  console.log(`${lunch} added to the end of the lunch menu.`);\n  return array;\n}\n// Adds a lunch to the start of the array and logs the action\nfunction addLunchToStart(array, lunch) {\n  array.unshift(lunch);\n  console.log(`${lunch} added to the start of the lunch menu.`);\n  return array;\n}\n\nfunction removeLastLunch(array) {\n  if (array.length === 0) {\n    console.log('No lunches to remove.');\n  } else {\n    const lunch = array.pop();\n    console.log(`${lunch} removed from the end of the lunch menu.`);\n  }\n  return array;\n}\n// Removes the first lunch from the array and logs the action\nfunction removeFirstLunch(array) {\n  if (array.length === 0) {\n    console.log('No lunches to remove.');\n  } else {\n    const lunch = array.shift();\n    console.log(`${lunch} removed from the start of the lunch menu.`);\n  }\n  return array;\n}\n// Selects a random lunch from the array and logs it\nfunction getRandomLunch(array) {\n  if (array.length === 0) {\n    console.log('No lunches available.');\n  } else {\n    const randomIndex = Math.floor(Math.random() * array.length);\n    console.log(`Randomly selected lunch: ${array[randomIndex]}`);\n  }\n}\n// Displays the current lunch menu\nfunction showLunchMenu(array) {\n  if (array.length === 0) {\n    console.log('The menu is empty.');\n  } else {\n    console.log(`Menu items: ${array.join(', ')}`);\n  }\n}\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-lanch-picker-program.js",
      "files": [
        {
          "name": "build-a-lanch-picker-program.js",
          "language": "javascript",
          "code": "console.log('Welcome to the Lunch Picker Program!');\nconsole.log(\n  \"You can add, remove, and select lunches from the menu, don't worry, you can always add more!\",\n);\nconsole.log(\"Let's get started!\");\n\nlet lunches = [];\n\nfunction addLunchToEnd(array, lunch) {\n  array.push(lunch);\n  console.log(`${lunch} added to the end of the lunch menu.`);\n  return array;\n}\n// Adds a lunch to the start of the array and logs the action\nfunction addLunchToStart(array, lunch) {\n  array.unshift(lunch);\n  console.log(`${lunch} added to the start of the lunch menu.`);\n  return array;\n}\n\nfunction removeLastLunch(array) {\n  if (array.length === 0) {\n    console.log('No lunches to remove.');\n  } else {\n    const lunch = array.pop();\n    console.log(`${lunch} removed from the end of the lunch menu.`);\n  }\n  return array;\n}\n// Removes the first lunch from the array and logs the action\nfunction removeFirstLunch(array) {\n  if (array.length === 0) {\n    console.log('No lunches to remove.');\n  } else {\n    const lunch = array.shift();\n    console.log(`${lunch} removed from the start of the lunch menu.`);\n  }\n  return array;\n}\n// Selects a random lunch from the array and logs it\nfunction getRandomLunch(array) {\n  if (array.length === 0) {\n    console.log('No lunches available.');\n  } else {\n    const randomIndex = Math.floor(Math.random() * array.length);\n    console.log(`Randomly selected lunch: ${array[randomIndex]}`);\n  }\n}\n// Displays the current lunch menu\nfunction showLunchMenu(array) {\n  if (array.length === 0) {\n    console.log('The menu is empty.');\n  } else {\n    console.log(`Menu items: ${array.join(', ')}`);\n  }\n}\n"
        }
      ]
    },
    {
      "title": "Build A Leap Year Calculator",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 468,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function isLeapYear(year) {\n  if (year % 400 === 0) {\n    return `${year} is a leap year.`;\n  } else if (year % 100 === 0) {\n    return `${year} is not a leap year.`;\n  } else if (year % 4 === 0) {\n    return `${year} is a leap year.`;\n  } else {\n    return `${year} is not a leap year.`;\n  }\n}\n// Example usage\nlet year = 2024;\n// Call the function with the year you want to check\nlet result = isLeapYear(year);\n// example usage\nconsole.log(result);\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-leap-year-calculator.js",
      "files": [
        {
          "name": "build-a-leap-year-calculator.js",
          "language": "javascript",
          "code": "function isLeapYear(year) {\n  if (year % 400 === 0) {\n    return `${year} is a leap year.`;\n  } else if (year % 100 === 0) {\n    return `${year} is not a leap year.`;\n  } else if (year % 4 === 0) {\n    return `${year} is a leap year.`;\n  } else {\n    return `${year} is not a leap year.`;\n  }\n}\n// Example usage\nlet year = 2024;\n// Call the function with the year you want to check\nlet result = isLeapYear(year);\n// example usage\nconsole.log(result);\n"
        }
      ]
    },
    {
      "title": "Build A Load Qualification Checker",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1063,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const minIncomeForDuplex = 60000;\nconst minCreditScoreForDuplex = 700;\n\nconst minIncomeForCondo = 45000;\nconst minCreditScoreForCondo = 680;\n\nconst minIncomeForCar = 30000;\nconst minCreditScoreForCar = 650;\n\nfunction getLoanMessage(annualIncome, creditScore) {\n  if(creditScore >= minCreditScoreForDuplex && annualIncome >= minIncomeForDuplex) {\n    return \"You qualify for a duplex, condo, and car loan.\";\n  } else if (annualIncome >= minIncomeForCondo && creditScore >= minCreditScoreForCondo) {\n    return \"You qualify for a condo and car loan.\";\n  } else if (annualIncome >= minIncomeForCar && creditScore >= minCreditScoreForCar) {\n    return \"You qualify for a car loan.\";\n  } else {\n    return \"You don't qualify for any loans.\";\n  }\n}\n\nlet duplexLoanMsg = getLoanMessage(85000, 850);\nlet condoLoanMsg = getLoanMessage(65000, 690);\nlet carLoanMsg = getLoanMessage(45000, 660);\nlet noLoanMsg = getLoanMessage(25000, 550);\n\nconsole.log(duplexLoanMsg);\nconsole.log(condoLoanMsg);\nconsole.log(carLoanMsg);\nconsole.log(noLoanMsg);\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-load-qualification-checker.js",
      "files": [
        {
          "name": "build-a-load-qualification-checker.js",
          "language": "javascript",
          "code": "const minIncomeForDuplex = 60000;\nconst minCreditScoreForDuplex = 700;\n\nconst minIncomeForCondo = 45000;\nconst minCreditScoreForCondo = 680;\n\nconst minIncomeForCar = 30000;\nconst minCreditScoreForCar = 650;\n\nfunction getLoanMessage(annualIncome, creditScore) {\n  if(creditScore >= minCreditScoreForDuplex && annualIncome >= minIncomeForDuplex) {\n    return \"You qualify for a duplex, condo, and car loan.\";\n  } else if (annualIncome >= minIncomeForCondo && creditScore >= minCreditScoreForCondo) {\n    return \"You qualify for a condo and car loan.\";\n  } else if (annualIncome >= minIncomeForCar && creditScore >= minCreditScoreForCar) {\n    return \"You qualify for a car loan.\";\n  } else {\n    return \"You don't qualify for any loans.\";\n  }\n}\n\nlet duplexLoanMsg = getLoanMessage(85000, 850);\nlet condoLoanMsg = getLoanMessage(65000, 690);\nlet carLoanMsg = getLoanMessage(45000, 660);\nlet noLoanMsg = getLoanMessage(25000, 550);\n\nconsole.log(duplexLoanMsg);\nconsole.log(condoLoanMsg);\nconsole.log(carLoanMsg);\nconsole.log(noLoanMsg);\n"
        }
      ]
    },
    {
      "title": "Build A Logic Checker App Instructions Script",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 394,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const hasDeveloperJob = true;\n\nif (hasDeveloperJob) {\n  console.log(\"Timmy is employed as a developer.\");\n}\n\nconst isTimmyAGamer = false;\n\nif (isTimmyAGamer) {\n  console.log(\"Timmy loves to play World of Warcraft.\");\n}\n\nconst timmyAge = 18;\n\nif (timmyAge >= 16) {\n  console.log(\"Timmy is old enough to drive.\");\n} else {\n  console.log(\"Timmy is not old enough to drive.\");\n}\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-logic-checker-app-instructions-script.js",
      "files": [
        {
          "name": "build-a-logic-checker-app-instructions-script.js",
          "language": "javascript",
          "code": "const hasDeveloperJob = true;\n\nif (hasDeveloperJob) {\n  console.log(\"Timmy is employed as a developer.\");\n}\n\nconst isTimmyAGamer = false;\n\nif (isTimmyAGamer) {\n  console.log(\"Timmy loves to play World of Warcraft.\");\n}\n\nconst timmyAge = 18;\n\nif (timmyAge >= 16) {\n  console.log(\"Timmy is old enough to drive.\");\n} else {\n  console.log(\"Timmy is not old enough to drive.\");\n}\n"
        }
      ]
    },
    {
      "title": "Build A Math",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1495,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const botName = \"MathBot\";\nconst greeting = `Hi there! My name is ${botName} and I am here to teach you about the Math object!`;\n\nconsole.log(greeting);\n\nconsole.log(\"The Math.random() method returns a pseudo random number greater than or equal to 0 and less than 1.\");\n\nconst randomNum = Math.random();\nconsole.log(randomNum);\n\nconsole.log(\"Now, generate a random number between two values.\");\n\nconst min = 1;\nconst max = 100;\n\nconst randomNum2 = Math.random() * (max - min) + min;\nconsole.log(randomNum2);\n\nconsole.log(\"The Math.floor() method rounds the value down to the nearest whole integer.\");\n\nconst numRoundedDown = Math.floor(6.7);\nconsole.log(numRoundedDown);\n\nconsole.log(\"Now, generate a random integer between two values.\");\n\nconst randomInt = Math.floor(Math.random() * (max - min) + min);\nconsole.log(randomInt);\n\nconsole.log(\"The Math.ceil() method rounds the value up to the nearest whole integer.\");\n\nconst numRoundedUp = Math.ceil(3.2);\nconsole.log(numRoundedUp);\n\nconsole.log(\n  \"The Math.round() method rounds the value to the nearest whole integer.\"\n);\n\nconst numRounded = Math.round(2.7);\nconsole.log(numRounded);\nconst numRounded2 = Math.round(11.2);\nconsole.log(numRounded2);\n\nconsole.log(\"The Math.max() and Math.min() methods are used to get the maximum and minimum number from a range.\");\n\nconst maxNum = Math.max(3, 125, 55, 24);\nconsole.log(maxNum);\nconst minNum = Math.min(6, 90, 14, 90, 2);\nconsole.log(minNum);\n\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-math.js",
      "files": [
        {
          "name": "build-a-math.js",
          "language": "javascript",
          "code": "const botName = \"MathBot\";\nconst greeting = `Hi there! My name is ${botName} and I am here to teach you about the Math object!`;\n\nconsole.log(greeting);\n\nconsole.log(\"The Math.random() method returns a pseudo random number greater than or equal to 0 and less than 1.\");\n\nconst randomNum = Math.random();\nconsole.log(randomNum);\n\nconsole.log(\"Now, generate a random number between two values.\");\n\nconst min = 1;\nconst max = 100;\n\nconst randomNum2 = Math.random() * (max - min) + min;\nconsole.log(randomNum2);\n\nconsole.log(\"The Math.floor() method rounds the value down to the nearest whole integer.\");\n\nconst numRoundedDown = Math.floor(6.7);\nconsole.log(numRoundedDown);\n\nconsole.log(\"Now, generate a random integer between two values.\");\n\nconst randomInt = Math.floor(Math.random() * (max - min) + min);\nconsole.log(randomInt);\n\nconsole.log(\"The Math.ceil() method rounds the value up to the nearest whole integer.\");\n\nconst numRoundedUp = Math.ceil(3.2);\nconsole.log(numRoundedUp);\n\nconsole.log(\n  \"The Math.round() method rounds the value to the nearest whole integer.\"\n);\n\nconst numRounded = Math.round(2.7);\nconsole.log(numRounded);\nconst numRounded2 = Math.round(11.2);\nconsole.log(numRounded2);\n\nconsole.log(\"The Math.max() and Math.min() methods are used to get the maximum and minimum number from a range.\");\n\nconst maxNum = Math.max(3, 125, 55, 24);\nconsole.log(maxNum);\nconst minNum = Math.min(6, 90, 14, 90, 2);\nconsole.log(minNum);\n\n"
        }
      ]
    },
    {
      "title": "Build A Missing Letter Dectetor",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 399,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function fearNotLetter(str) {\n  for (let i = 0; i < str.length - 1; i++) {\n    const current = str.charCodeAt(i);\n    const next = str.charCodeAt(i + 1);\n\n    if (next - current > 1) {\n      return String.fromCharCode(current + 1);\n    }\n  }\n\n  return undefined;\n}\n\nconsole.log(fearNotLetter(\"abce\"));\nconsole.log(fearNotLetter(\"abcdefghjklmno\"));\nconsole.log(fearNotLetter(\"stvwx\"));",
      "path": "Front-End Development Libraries/JavaScript/build-a-missing-letter-dectetor.js",
      "files": [
        {
          "name": "build-a-missing-letter-dectetor.js",
          "language": "javascript",
          "code": "function fearNotLetter(str) {\n  for (let i = 0; i < str.length - 1; i++) {\n    const current = str.charCodeAt(i);\n    const next = str.charCodeAt(i + 1);\n\n    if (next - current > 1) {\n      return String.fromCharCode(current + 1);\n    }\n  }\n\n  return undefined;\n}\n\nconsole.log(fearNotLetter(\"abce\"));\nconsole.log(fearNotLetter(\"abcdefghjklmno\"));\nconsole.log(fearNotLetter(\"stvwx\"));"
        }
      ]
    },
    {
      "title": "Build A Profile Lookup",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 993,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "let contacts = [\n  {\n    firstName: \"Akira\",\n    lastName: \"Laine\",\n    number: \"0543236543\",\n    likes: [\"Pizza\", \"Coding\", \"Brownie Points\"],\n  },\n  {\n    firstName: \"Harry\",\n    lastName: \"Potter\",\n    number: \"0994372684\",\n    likes: [\"Hogwarts\", \"Magic\", \"Hagrid\"],\n  },\n  {\n    firstName: \"Sherlock\",\n    lastName: \"Holmes\",\n    number: \"0487345643\",\n    likes: [\"Intriguing Cases\", \"Violin\"],\n  },\n  {\n    firstName: \"Kristian\",\n    lastName: \"Vos\",\n    number: \"unknown\",\n    likes: [\"JavaScript\", \"Gaming\", \"Foxes\"],\n  },\n];\n\nfunction lookUpProfile(name, prop) {\n  for (const contact of contacts) {\n    if (contact.firstName === name) {\n      if (contact.hasOwnProperty(prop)) {\n        return contact[prop];\n      }\n\n      return \"No such property\";\n    }\n  }\n\n  return \"No such contact\";\n}\n\n\nconsole.log(lookUpProfile(\"Akira\", \"likes\"));\nconsole.log(lookUpProfile(\"Kristian\", \"lastName\"));\nconsole.log(lookUpProfile(\"Sherlock\", \"likes\"));",
      "path": "Front-End Development Libraries/JavaScript/build-a-profile-lookup.js",
      "files": [
        {
          "name": "build-a-profile-lookup.js",
          "language": "javascript",
          "code": "let contacts = [\n  {\n    firstName: \"Akira\",\n    lastName: \"Laine\",\n    number: \"0543236543\",\n    likes: [\"Pizza\", \"Coding\", \"Brownie Points\"],\n  },\n  {\n    firstName: \"Harry\",\n    lastName: \"Potter\",\n    number: \"0994372684\",\n    likes: [\"Hogwarts\", \"Magic\", \"Hagrid\"],\n  },\n  {\n    firstName: \"Sherlock\",\n    lastName: \"Holmes\",\n    number: \"0487345643\",\n    likes: [\"Intriguing Cases\", \"Violin\"],\n  },\n  {\n    firstName: \"Kristian\",\n    lastName: \"Vos\",\n    number: \"unknown\",\n    likes: [\"JavaScript\", \"Gaming\", \"Foxes\"],\n  },\n];\n\nfunction lookUpProfile(name, prop) {\n  for (const contact of contacts) {\n    if (contact.firstName === name) {\n      if (contact.hasOwnProperty(prop)) {\n        return contact[prop];\n      }\n\n      return \"No such property\";\n    }\n  }\n\n  return \"No such contact\";\n}\n\n\nconsole.log(lookUpProfile(\"Akira\", \"likes\"));\nconsole.log(lookUpProfile(\"Kristian\", \"lastName\"));\nconsole.log(lookUpProfile(\"Sherlock\", \"likes\"));"
        }
      ]
    },
    {
      "title": "Build A Proofreading Tool",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1217,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "\nfunction isPalindrome(word) {\n  const normalized = word.toLowerCase();\n  const reversed = normalized.split(\"\").reverse().join(\"\");\n\n  return normalized === reversed;\n}\n\nfunction findPalindromeBreaks(words) {\n  const breaks = [];\n\n  for (let i = 0; i < words.length; i++) {\n    if (!isPalindrome(words[i])) {\n      breaks.push(i);\n    }\n  }\n\n  return breaks;\n}\n\nfunction findRepeatedPhrases(words, phraseLength) {\n  if (phraseLength <= 0 || phraseLength >= words.length) {\n    return [];\n  }\n\n  const phrases = new Map();\n  const repeatedIndices = [];\n\n  for (let i = 0; i <= words.length - phraseLength; i++) {\n    const phrase = JSON.stringify(words.slice(i, i + phraseLength));\n\n    if (!phrases.has(phrase)) {\n      phrases.set(phrase, []);\n    }\n\n    phrases.get(phrase).push(i);\n  }\n\n  for (const indices of phrases.values()) {\n    if (indices.length > 1) {\n      repeatedIndices.push(...indices);\n    }\n  }\n\n  return repeatedIndices.sort((a, b) => a - b);\n}\n\nfunction analyzeTexts(texts, phraseLength) {\n  return texts.map(words => ({\n    repeatedPhrases: findRepeatedPhrases(words, phraseLength),\n    palindromeBreaks: findPalindromeBreaks(words)\n  }));\n}\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-proofreading-tool.js",
      "files": [
        {
          "name": "build-a-proofreading-tool.js",
          "language": "javascript",
          "code": "\nfunction isPalindrome(word) {\n  const normalized = word.toLowerCase();\n  const reversed = normalized.split(\"\").reverse().join(\"\");\n\n  return normalized === reversed;\n}\n\nfunction findPalindromeBreaks(words) {\n  const breaks = [];\n\n  for (let i = 0; i < words.length; i++) {\n    if (!isPalindrome(words[i])) {\n      breaks.push(i);\n    }\n  }\n\n  return breaks;\n}\n\nfunction findRepeatedPhrases(words, phraseLength) {\n  if (phraseLength <= 0 || phraseLength >= words.length) {\n    return [];\n  }\n\n  const phrases = new Map();\n  const repeatedIndices = [];\n\n  for (let i = 0; i <= words.length - phraseLength; i++) {\n    const phrase = JSON.stringify(words.slice(i, i + phraseLength));\n\n    if (!phrases.has(phrase)) {\n      phrases.set(phrase, []);\n    }\n\n    phrases.get(phrase).push(i);\n  }\n\n  for (const indices of phrases.values()) {\n    if (indices.length > 1) {\n      repeatedIndices.push(...indices);\n    }\n  }\n\n  return repeatedIndices.sort((a, b) => a - b);\n}\n\nfunction analyzeTexts(texts, phraseLength) {\n  return texts.map(words => ({\n    repeatedPhrases: findRepeatedPhrases(words, phraseLength),\n    palindromeBreaks: findPalindromeBreaks(words)\n  }));\n}\n"
        }
      ]
    },
    {
      "title": "Build A Quiz Game",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1692,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const questions = [\n  {\n    category: 'Science',\n    question: 'What planet is known as the Red Planet?',\n    choices: ['Earth', 'Mars', 'Jupiter'],\n    answer: 'Mars',\n  },\n  {\n    category: 'Geography',\n    question: 'What is the capital of France?',\n    choices: ['London', 'Berlin', 'Paris'],\n    answer: 'Paris',\n  },\n  {\n    category: 'History',\n    question: 'Who was the first President of the United States?',\n    choices: ['Abraham Lincoln', 'George Washington', 'John Adams'],\n    answer: 'George Washington',\n  },\n  {\n    category: 'Technology',\n    question: 'What does HTML stand for?',\n    choices: [\n      'HyperText Markup Language',\n      'HighText Machine Language',\n      'HyperTool Markup Language',\n    ],\n    answer: 'HyperText Markup Language',\n  },\n  {\n    category: 'Mathematics',\n    question: 'What is the square root of 64?',\n    choices: ['6', '7', '8'],\n    answer: '8',\n  },\n];\n\nfunction getRandomQuestion(questions) {\n  const randomIndex = Math.floor(Math.random() * questions.length);\n  return questions[randomIndex];\n}\n\nfunction getRandomComputerChoice(choices) {\n  const randomIndex = Math.floor(Math.random() * choices.length);\n  return choices[randomIndex];\n}\n\nfunction getResults(question, computerChoice) {\n  if (computerChoice === question.answer) {\n    return \"The computer's choice is correct!\";\n  } else {\n    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;\n  }\n}\n\nconsole.log(getRandomQuestion(questions));\nconsole.log(getRandomComputerChoice(questions[0].choices));\nconsole.log(getResults(questions[0], getRandomComputerChoice(questions[0].choices)));\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-quiz-game.js",
      "files": [
        {
          "name": "build-a-quiz-game.js",
          "language": "javascript",
          "code": "const questions = [\n  {\n    category: 'Science',\n    question: 'What planet is known as the Red Planet?',\n    choices: ['Earth', 'Mars', 'Jupiter'],\n    answer: 'Mars',\n  },\n  {\n    category: 'Geography',\n    question: 'What is the capital of France?',\n    choices: ['London', 'Berlin', 'Paris'],\n    answer: 'Paris',\n  },\n  {\n    category: 'History',\n    question: 'Who was the first President of the United States?',\n    choices: ['Abraham Lincoln', 'George Washington', 'John Adams'],\n    answer: 'George Washington',\n  },\n  {\n    category: 'Technology',\n    question: 'What does HTML stand for?',\n    choices: [\n      'HyperText Markup Language',\n      'HighText Machine Language',\n      'HyperTool Markup Language',\n    ],\n    answer: 'HyperText Markup Language',\n  },\n  {\n    category: 'Mathematics',\n    question: 'What is the square root of 64?',\n    choices: ['6', '7', '8'],\n    answer: '8',\n  },\n];\n\nfunction getRandomQuestion(questions) {\n  const randomIndex = Math.floor(Math.random() * questions.length);\n  return questions[randomIndex];\n}\n\nfunction getRandomComputerChoice(choices) {\n  const randomIndex = Math.floor(Math.random() * choices.length);\n  return choices[randomIndex];\n}\n\nfunction getResults(question, computerChoice) {\n  if (computerChoice === question.answer) {\n    return \"The computer's choice is correct!\";\n  } else {\n    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;\n  }\n}\n\nconsole.log(getRandomQuestion(questions));\nconsole.log(getRandomComputerChoice(questions[0].choices));\nconsole.log(getResults(questions[0], getRandomComputerChoice(questions[0].choices)));\n"
        }
      ]
    },
    {
      "title": "Build A Recipe Tracker",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1604,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const recipes = [];\n\nconst recipe1 = {\n  name: \"Spaghetti Carbonara\",\n  ingredients: [\"spaghetti\", \"Parmesan cheese\", \"pancetta\", \"black pepper\"],\n  cookingTime: 22,\n  totalIngredients: null,\n  difficultyLevel: \"\"\n};\n\nconst recipe2 = {\n  name: \"Chicken Curry\",\n  ingredients: [\"chicken breast\", \"coconut milk\", \"curry powder\", \"onion\", \"garlic\"],\n  cookingTime: 42,\n  totalIngredients: null,\n  difficultyLevel: \"\"\n};\n\nconst recipe3 = {\n  name: \"Vegetable Stir Fry\",\n  ingredients: [\"broccoli\", \"carrot\", \"bell pepper\"],\n  cookingTime: 15,\n  totalIngredients: null,\n  difficultyLevel: \"\"\n};\n\nrecipes.push(recipe1, recipe2, recipe3);\n\nfunction getTotalIngredients(ingredients) {\n  return ingredients.length;\n}\n\nfunction getDifficultyLevel(cookingTime) {\n  if (cookingTime <= 30) {\n    return \"easy\";\n  } else if (cookingTime <= 60) {\n    return \"medium\";\n  } else {\n    return \"hard\";\n  }\n}\n\nconst recipe1TotalIngredients = getTotalIngredients(recipe1.ingredients);\nconsole.log(recipe1TotalIngredients);\n\nconst recipe1DifficultyLevel = getDifficultyLevel(recipe1.cookingTime);\nconsole.log(recipe1DifficultyLevel);\n\nrecipe1.totalIngredients = getTotalIngredients(recipe1.ingredients);\nrecipe1.difficultyLevel = getDifficultyLevel(recipe1.cookingTime);\n\nrecipe2.totalIngredients = getTotalIngredients(recipe2.ingredients);\nrecipe2.difficultyLevel = getDifficultyLevel(recipe2.cookingTime);\n\nrecipe3.totalIngredients = getTotalIngredients(recipe3.ingredients);\nrecipe3.difficultyLevel = getDifficultyLevel(recipe3.cookingTime);\n\nconsole.log(recipes);\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-recipe-tracker.js",
      "files": [
        {
          "name": "build-a-recipe-tracker.js",
          "language": "javascript",
          "code": "const recipes = [];\n\nconst recipe1 = {\n  name: \"Spaghetti Carbonara\",\n  ingredients: [\"spaghetti\", \"Parmesan cheese\", \"pancetta\", \"black pepper\"],\n  cookingTime: 22,\n  totalIngredients: null,\n  difficultyLevel: \"\"\n};\n\nconst recipe2 = {\n  name: \"Chicken Curry\",\n  ingredients: [\"chicken breast\", \"coconut milk\", \"curry powder\", \"onion\", \"garlic\"],\n  cookingTime: 42,\n  totalIngredients: null,\n  difficultyLevel: \"\"\n};\n\nconst recipe3 = {\n  name: \"Vegetable Stir Fry\",\n  ingredients: [\"broccoli\", \"carrot\", \"bell pepper\"],\n  cookingTime: 15,\n  totalIngredients: null,\n  difficultyLevel: \"\"\n};\n\nrecipes.push(recipe1, recipe2, recipe3);\n\nfunction getTotalIngredients(ingredients) {\n  return ingredients.length;\n}\n\nfunction getDifficultyLevel(cookingTime) {\n  if (cookingTime <= 30) {\n    return \"easy\";\n  } else if (cookingTime <= 60) {\n    return \"medium\";\n  } else {\n    return \"hard\";\n  }\n}\n\nconst recipe1TotalIngredients = getTotalIngredients(recipe1.ingredients);\nconsole.log(recipe1TotalIngredients);\n\nconst recipe1DifficultyLevel = getDifficultyLevel(recipe1.cookingTime);\nconsole.log(recipe1DifficultyLevel);\n\nrecipe1.totalIngredients = getTotalIngredients(recipe1.ingredients);\nrecipe1.difficultyLevel = getDifficultyLevel(recipe1.cookingTime);\n\nrecipe2.totalIngredients = getTotalIngredients(recipe2.ingredients);\nrecipe2.difficultyLevel = getDifficultyLevel(recipe2.cookingTime);\n\nrecipe3.totalIngredients = getTotalIngredients(recipe3.ingredients);\nrecipe3.difficultyLevel = getDifficultyLevel(recipe3.cookingTime);\n\nconsole.log(recipes);\n"
        }
      ]
    },
    {
      "title": "Build A Record Collection",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 868,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function updateRecords(records, id, prop, value) {\n  if (value === '') {\n    delete records[id][prop];\n  } else if (prop !== 'tracks') {\n    records[id][prop] = value;\n  } else {\n    if (!records[id].hasOwnProperty('tracks')) {\n      records[id].tracks = [];\n    }\n\n    records[id].tracks.push(value);\n  }\n\n  return records;\n}\n\nconsole.log(\n  updateRecords(\n    {\n      2548: {\n        albumTitle: 'Slippery When Wet',\n        artist: 'Bon Jovi',\n        tracks: ['Let It Rock', 'You Give Love a Bad Name'],\n      },\n      2468: {\n        albumTitle: '1999',\n        artist: 'Prince',\n        tracks: ['1999', 'Little Red Corvette'],\n      },\n      1245: {\n        artist: 'Robert Palmer',\n        tracks: [],\n      },\n      5439: {\n        albumTitle: 'ABBA Gold',\n      },\n    },\n    5439,\n    'artist',\n    'ABBA',\n  ),\n);\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-record-collection.js",
      "files": [
        {
          "name": "build-a-record-collection.js",
          "language": "javascript",
          "code": "function updateRecords(records, id, prop, value) {\n  if (value === '') {\n    delete records[id][prop];\n  } else if (prop !== 'tracks') {\n    records[id][prop] = value;\n  } else {\n    if (!records[id].hasOwnProperty('tracks')) {\n      records[id].tracks = [];\n    }\n\n    records[id].tracks.push(value);\n  }\n\n  return records;\n}\n\nconsole.log(\n  updateRecords(\n    {\n      2548: {\n        albumTitle: 'Slippery When Wet',\n        artist: 'Bon Jovi',\n        tracks: ['Let It Rock', 'You Give Love a Bad Name'],\n      },\n      2468: {\n        albumTitle: '1999',\n        artist: 'Prince',\n        tracks: ['1999', 'Little Red Corvette'],\n      },\n      1245: {\n        artist: 'Robert Palmer',\n        tracks: [],\n      },\n      5439: {\n        albumTitle: 'ABBA Gold',\n      },\n    },\n    5439,\n    'artist',\n    'ABBA',\n  ),\n);\n"
        }
      ]
    },
    {
      "title": "Build A Sentence Analyzer",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1397,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function getVowelCount(sentence) {\n  const vowels = \"aeiou\";\n  let count = 0;\n\n  for (const char of sentence.toLowerCase()) {\n    if (vowels.includes(char)) {\n      count++;\n    }\n  }\n  return count;\n}\n\nconst vowelCount = getVowelCount(\"Apples are tasty fruits\");\nconsole.log(`Vowel Count: ${vowelCount}`);\n\nfunction getConsonantCount(sentence) {\n  const consonants = \"bcdfghjklmnpqrstvwxyz\";\n  let count = 0;\n\n  for (const char of sentence.toLowerCase()) {\n    if (consonants.includes(char)) {\n      count++;\n    }\n  }\n  return count;\n}\n\nconst consonantCount = getConsonantCount(\"Coding is fun\");\nconsole.log(`Consonant Count: ${consonantCount}`);\n\nfunction getPunctuationCount(sentence) {\n  const punctuations = \".,!?;:-()[]{}\\\"'–\";\n  let count = 0;\n\n  for (const char of sentence) {\n    if (punctuations.includes(char)) {\n      count++;\n    }\n  }\n  return count;\n}\n\nconst punctuationCount = getPunctuationCount(\"WHAT?!?!?!?!?\");\nconsole.log(`Punctuation Count: ${punctuationCount}`);\n\nfunction getWordCount(sentence) {\n  if (sentence.trim() === \"\") {\n    return 0;\n  }\n  \n  const words = sentence.trim().split(\" \");\n  let count = 0;\n\n  for (const word of words) {\n    if (word !== \"\") {\n      count++;\n    }\n  }\n\n  return count;\n}\n\nconst wordCount = getWordCount(\"I love freeCodeCamp\");\n\nconsole.log(`Word Count: ${wordCount}`);",
      "path": "Front-End Development Libraries/JavaScript/build-a-sentence-analyzer.js",
      "files": [
        {
          "name": "build-a-sentence-analyzer.js",
          "language": "javascript",
          "code": "function getVowelCount(sentence) {\n  const vowels = \"aeiou\";\n  let count = 0;\n\n  for (const char of sentence.toLowerCase()) {\n    if (vowels.includes(char)) {\n      count++;\n    }\n  }\n  return count;\n}\n\nconst vowelCount = getVowelCount(\"Apples are tasty fruits\");\nconsole.log(`Vowel Count: ${vowelCount}`);\n\nfunction getConsonantCount(sentence) {\n  const consonants = \"bcdfghjklmnpqrstvwxyz\";\n  let count = 0;\n\n  for (const char of sentence.toLowerCase()) {\n    if (consonants.includes(char)) {\n      count++;\n    }\n  }\n  return count;\n}\n\nconst consonantCount = getConsonantCount(\"Coding is fun\");\nconsole.log(`Consonant Count: ${consonantCount}`);\n\nfunction getPunctuationCount(sentence) {\n  const punctuations = \".,!?;:-()[]{}\\\"'–\";\n  let count = 0;\n\n  for (const char of sentence) {\n    if (punctuations.includes(char)) {\n      count++;\n    }\n  }\n  return count;\n}\n\nconst punctuationCount = getPunctuationCount(\"WHAT?!?!?!?!?\");\nconsole.log(`Punctuation Count: ${punctuationCount}`);\n\nfunction getWordCount(sentence) {\n  if (sentence.trim() === \"\") {\n    return 0;\n  }\n  \n  const words = sentence.trim().split(\" \");\n  let count = 0;\n\n  for (const word of words) {\n    if (word !== \"\") {\n      count++;\n    }\n  }\n\n  return count;\n}\n\nconst wordCount = getWordCount(\"I love freeCodeCamp\");\n\nconsole.log(`Word Count: ${wordCount}`);"
        }
      ]
    },
    {
      "title": "Build A Shopping List",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1101,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "console.log('Grocery shopping list');\n\nconst shoppingList = [];\n\nconsole.log('It will be nice to have some fruit to eat.');\n\nshoppingList.push('Apples');\n\nfunction getShoppingListMsg(arr) {\n  return `Current Shopping List: ${arr}`;\n}\n\nconsole.log(getShoppingListMsg(shoppingList));\n\nshoppingList.push('Grapes');\nconsole.log(getShoppingListMsg(shoppingList));\n\nconsole.log('It looks like we need to get some cooking oil.');\n\nshoppingList.unshift('Vegetable Oil');\nconsole.log(getShoppingListMsg(shoppingList));\n\nshoppingList.push('Popcorn', 'Beef Jerky', 'Potato Chips');\nconsole.log(getShoppingListMsg(shoppingList));\n\nconsole.log('This looks like too much junk food.');\n\nshoppingList.pop();\nconsole.log(getShoppingListMsg(shoppingList));\n\nconsole.log('It might be nice to get a dessert.');\n\nshoppingList.unshift('Chocolate Cake');\nconsole.log(getShoppingListMsg(shoppingList));\n\nconsole.log('On second thought, maybe we should be more health conscious.');\n\nshoppingList.shift();\nshoppingList[0] = 'Canola Oil';\n\nconsole.log(getShoppingListMsg(shoppingList));\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-shopping-list.js",
      "files": [
        {
          "name": "build-a-shopping-list.js",
          "language": "javascript",
          "code": "console.log('Grocery shopping list');\n\nconst shoppingList = [];\n\nconsole.log('It will be nice to have some fruit to eat.');\n\nshoppingList.push('Apples');\n\nfunction getShoppingListMsg(arr) {\n  return `Current Shopping List: ${arr}`;\n}\n\nconsole.log(getShoppingListMsg(shoppingList));\n\nshoppingList.push('Grapes');\nconsole.log(getShoppingListMsg(shoppingList));\n\nconsole.log('It looks like we need to get some cooking oil.');\n\nshoppingList.unshift('Vegetable Oil');\nconsole.log(getShoppingListMsg(shoppingList));\n\nshoppingList.push('Popcorn', 'Beef Jerky', 'Potato Chips');\nconsole.log(getShoppingListMsg(shoppingList));\n\nconsole.log('This looks like too much junk food.');\n\nshoppingList.pop();\nconsole.log(getShoppingListMsg(shoppingList));\n\nconsole.log('It might be nice to get a dessert.');\n\nshoppingList.unshift('Chocolate Cake');\nconsole.log(getShoppingListMsg(shoppingList));\n\nconsole.log('On second thought, maybe we should be more health conscious.');\n\nshoppingList.shift();\nshoppingList[0] = 'Canola Oil';\n\nconsole.log(getShoppingListMsg(shoppingList));\n"
        }
      ]
    },
    {
      "title": "Build A Smart Pantry Restocker",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1732,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "\nfunction parseShipment(rawData) {\n  const shipment = [];\n  const seenSKUs = new Set();\n\n  for (const line of rawData) {\n    const [sku, name, qty, expires, zone = \"general\"] =\n      line.split(\"|\").map(value => value.trim());\n\n    if (seenSKUs.has(sku)) {\n      continue;\n    }\n\n    seenSKUs.add(sku);\n\n    shipment.push({\n      sku,\n      name,\n      qty: Number(qty),\n      expires,\n      zone: zone || \"general\"\n    });\n  }\n\n  return shipment;\n}\n\nfunction planRestock(pantry, shipment) {\n  const actions = [];\n\n  for (const item of shipment) {\n    let type;\n\n    if (item.qty <= 0) {\n      type = \"discard\";\n    } else if (pantry.some(p => p.sku === item.sku)) {\n      type = \"restock\";\n    } else {\n      type = \"donate\";\n    }\n\n    actions.push({\n      type,\n      item\n    });\n  }\n\n  return actions;\n}\n\nfunction groupByZone(actions) {\n  const grouped = {};\n\n  for (const action of actions) {\n    const zone = action.item.zone || \"general\";\n\n    if (!grouped[zone]) {\n      grouped[zone] = [];\n    }\n\n    grouped[zone].push(action);\n  }\n\n  return grouped;\n}\n\nfunction clonePantry(pantry) {\n  return JSON.parse(JSON.stringify(pantry));\n}\n\n// Example data\nconst pantry = [\n  {\n    sku: \"A001\",\n    name: \"Rice\",\n    qty: 10,\n    expires: \"2027-01-01\",\n    zone: \"dry\"\n  }\n];\n\nconst rawData = [\n  \"A001|Rice|5|2027-02-01|dry\",\n  \"B002|Milk|3|2027-01-15|cold\",\n  \"C003|Bread|0|2027-01-10\",\n  \"A001|Rice|8|2027-03-01|dry\"\n];\n\nconst clonedPantry = clonePantry(pantry);\nconst shipment = parseShipment(rawData);\nconst actions = planRestock(clonedPantry, shipment);\nconst groupedActions = groupByZone(actions);\n\nconsole.log(groupedActions);\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-smart-pantry-restocker.js",
      "files": [
        {
          "name": "build-a-smart-pantry-restocker.js",
          "language": "javascript",
          "code": "\nfunction parseShipment(rawData) {\n  const shipment = [];\n  const seenSKUs = new Set();\n\n  for (const line of rawData) {\n    const [sku, name, qty, expires, zone = \"general\"] =\n      line.split(\"|\").map(value => value.trim());\n\n    if (seenSKUs.has(sku)) {\n      continue;\n    }\n\n    seenSKUs.add(sku);\n\n    shipment.push({\n      sku,\n      name,\n      qty: Number(qty),\n      expires,\n      zone: zone || \"general\"\n    });\n  }\n\n  return shipment;\n}\n\nfunction planRestock(pantry, shipment) {\n  const actions = [];\n\n  for (const item of shipment) {\n    let type;\n\n    if (item.qty <= 0) {\n      type = \"discard\";\n    } else if (pantry.some(p => p.sku === item.sku)) {\n      type = \"restock\";\n    } else {\n      type = \"donate\";\n    }\n\n    actions.push({\n      type,\n      item\n    });\n  }\n\n  return actions;\n}\n\nfunction groupByZone(actions) {\n  const grouped = {};\n\n  for (const action of actions) {\n    const zone = action.item.zone || \"general\";\n\n    if (!grouped[zone]) {\n      grouped[zone] = [];\n    }\n\n    grouped[zone].push(action);\n  }\n\n  return grouped;\n}\n\nfunction clonePantry(pantry) {\n  return JSON.parse(JSON.stringify(pantry));\n}\n\n// Example data\nconst pantry = [\n  {\n    sku: \"A001\",\n    name: \"Rice\",\n    qty: 10,\n    expires: \"2027-01-01\",\n    zone: \"dry\"\n  }\n];\n\nconst rawData = [\n  \"A001|Rice|5|2027-02-01|dry\",\n  \"B002|Milk|3|2027-01-15|cold\",\n  \"C003|Bread|0|2027-01-10\",\n  \"A001|Rice|8|2027-03-01|dry\"\n];\n\nconst clonedPantry = clonePantry(pantry);\nconst shipment = parseShipment(rawData);\nconst actions = planRestock(clonedPantry, shipment);\nconst groupedActions = groupByZone(actions);\n\nconsole.log(groupedActions);\n"
        }
      ]
    },
    {
      "title": "Build A Space Mission Roster",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 2861,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const squad = [];\n\nconst firstAstronaut = {\n  id: 1,\n  name: \"Andy\",\n  role: \"Commander\",\n  isEVAEligible: true,\n  priority: 3\n};\n\nfunction addCrewMember(crew, astronaut) {\n  for (let i = 0; i < crew.length; i++) {\n    if (crew[i].id === astronaut.id) {\n      console.log(\"Duplicate ID: \" + astronaut.id);\n      return;\n    }\n  }\n  crew.push(astronaut);\n}\n\naddCrewMember(squad, firstAstronaut);\n\nconst remainingCrew = [\n  { id: 2, name: \"Bart\", role: \"Pilot\", isEVAEligible: false, priority: 8 },\n  { id: 3, name: \"Caroline\", role: \"Engineer\", isEVAEligible: true, priority: 4 },\n  { id: 4, name: \"Diego\", role: \"Scientist\", isEVAEligible: false, priority: 1 },\n  { id: 5, name: \"Elise\", role: \"Medic\", isEVAEligible: true, priority: 7 },\n  { id: 6, name: \"Felix\", role: \"Navigator\", isEVAEligible: true, priority: 6 },\n  { id: 7, name: \"Gertrude\", role: \"Communications\", isEVAEligible: false, priority: 4 },\n  { id: 8, name: \"Hank\", role: \"Mechanic\", isEVAEligible: true, priority: 2 },\n  { id: 9, name: \"Irene\", role: \"Specialist\", isEVAEligible: true, priority: 5 },\n  { id: 10, name: \"Joan\", role: \"Technician\", isEVAEligible: false, priority: 1 },\n];\n\nfor (let i = 0; i < remainingCrew.length; i++) {\n  addCrewMember(squad, remainingCrew[i]);\n}\n\nfunction swapCrewMembers(crew, fromIndex, toIndex) {\n  if (\n    fromIndex < 0 || \n    toIndex < 0 ||\n    fromIndex >= crew.length ||\n    toIndex >= crew.length\n  ) {\n    console.log(\"Invalid crew indices\");\n    return;\n  }\n\n  const updatedCrew = crew.slice();\n  updatedCrew[fromIndex] = updatedCrew.splice(toIndex, 1, updatedCrew[fromIndex])[0];\n\n  return updatedCrew; \n}\n\nconst updatedSquad = swapCrewMembers(squad, 2, 5);\n\nfunction sortByPriorityDescending(crew) {\n  for (let i = 0; i < crew.length - 1; i++) {\n    for (let j = 0; j < crew.length - 1 - i; j++) {\n      if (crew[j].priority < crew[j + 1].priority) {\n        const temp = crew[j];\n        crew[j] = crew[j + 1];\n        crew[j + 1] = temp;\n      }\n    }\n  }\n}\n\nfunction getEVAReadyCrew(crew) {\n  const eligible = [];\n  for (const astronaut of crew) {\n    if (astronaut.isEVAEligible) eligible.push(astronaut);\n  }\n  sortByPriorityDescending(eligible); \n\n  return eligible;\n}\n\nconst EVAReadySquad = getEVAReadyCrew(updatedSquad);\n\nfunction chunkCrew(crew, size) {\n  if (size < 1) {\n    console.log(\"Chunk size must be >= 1\");\n    return;\n  }\n\n  const chunks = [];\n  for (let i = 0; i < crew.length; i += size) {\n    chunks.push(crew.slice(i, i + size));\n  }\n\n  return chunks;\n}\n\nconst EVAChunks = chunkCrew(EVAReadySquad, 3);\n\nfunction printCrewSummary(crew) {\n  const sorted = crew.slice();\n  sortByPriorityDescending(sorted); \n  for (const astronaut of sorted) {\n    console.log(astronaut.name);\n  }\n}\n\n\nprintCrewSummary(updatedSquad);",
      "path": "Front-End Development Libraries/JavaScript/build-a-space-mission-roster.js",
      "files": [
        {
          "name": "build-a-space-mission-roster.js",
          "language": "javascript",
          "code": "const squad = [];\n\nconst firstAstronaut = {\n  id: 1,\n  name: \"Andy\",\n  role: \"Commander\",\n  isEVAEligible: true,\n  priority: 3\n};\n\nfunction addCrewMember(crew, astronaut) {\n  for (let i = 0; i < crew.length; i++) {\n    if (crew[i].id === astronaut.id) {\n      console.log(\"Duplicate ID: \" + astronaut.id);\n      return;\n    }\n  }\n  crew.push(astronaut);\n}\n\naddCrewMember(squad, firstAstronaut);\n\nconst remainingCrew = [\n  { id: 2, name: \"Bart\", role: \"Pilot\", isEVAEligible: false, priority: 8 },\n  { id: 3, name: \"Caroline\", role: \"Engineer\", isEVAEligible: true, priority: 4 },\n  { id: 4, name: \"Diego\", role: \"Scientist\", isEVAEligible: false, priority: 1 },\n  { id: 5, name: \"Elise\", role: \"Medic\", isEVAEligible: true, priority: 7 },\n  { id: 6, name: \"Felix\", role: \"Navigator\", isEVAEligible: true, priority: 6 },\n  { id: 7, name: \"Gertrude\", role: \"Communications\", isEVAEligible: false, priority: 4 },\n  { id: 8, name: \"Hank\", role: \"Mechanic\", isEVAEligible: true, priority: 2 },\n  { id: 9, name: \"Irene\", role: \"Specialist\", isEVAEligible: true, priority: 5 },\n  { id: 10, name: \"Joan\", role: \"Technician\", isEVAEligible: false, priority: 1 },\n];\n\nfor (let i = 0; i < remainingCrew.length; i++) {\n  addCrewMember(squad, remainingCrew[i]);\n}\n\nfunction swapCrewMembers(crew, fromIndex, toIndex) {\n  if (\n    fromIndex < 0 || \n    toIndex < 0 ||\n    fromIndex >= crew.length ||\n    toIndex >= crew.length\n  ) {\n    console.log(\"Invalid crew indices\");\n    return;\n  }\n\n  const updatedCrew = crew.slice();\n  updatedCrew[fromIndex] = updatedCrew.splice(toIndex, 1, updatedCrew[fromIndex])[0];\n\n  return updatedCrew; \n}\n\nconst updatedSquad = swapCrewMembers(squad, 2, 5);\n\nfunction sortByPriorityDescending(crew) {\n  for (let i = 0; i < crew.length - 1; i++) {\n    for (let j = 0; j < crew.length - 1 - i; j++) {\n      if (crew[j].priority < crew[j + 1].priority) {\n        const temp = crew[j];\n        crew[j] = crew[j + 1];\n        crew[j + 1] = temp;\n      }\n    }\n  }\n}\n\nfunction getEVAReadyCrew(crew) {\n  const eligible = [];\n  for (const astronaut of crew) {\n    if (astronaut.isEVAEligible) eligible.push(astronaut);\n  }\n  sortByPriorityDescending(eligible); \n\n  return eligible;\n}\n\nconst EVAReadySquad = getEVAReadyCrew(updatedSquad);\n\nfunction chunkCrew(crew, size) {\n  if (size < 1) {\n    console.log(\"Chunk size must be >= 1\");\n    return;\n  }\n\n  const chunks = [];\n  for (let i = 0; i < crew.length; i += size) {\n    chunks.push(crew.slice(i, i + size));\n  }\n\n  return chunks;\n}\n\nconst EVAChunks = chunkCrew(EVAReadySquad, 3);\n\nfunction printCrewSummary(crew) {\n  const sorted = crew.slice();\n  sortByPriorityDescending(sorted); \n  for (const astronaut of sorted) {\n    console.log(astronaut.name);\n  }\n}\n\n\nprintCrewSummary(updatedSquad);"
        }
      ]
    },
    {
      "title": "Build A String Repeating Function",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 146,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function repeatStringNumTimes(str, num) {\n  let result = \"\";\n\n  for (let i = 0; i < num; i++) {\n    result += str;\n  }\n\n  return result;\n}",
      "path": "Front-End Development Libraries/JavaScript/build-a-string-repeating-function.js",
      "files": [
        {
          "name": "build-a-string-repeating-function.js",
          "language": "javascript",
          "code": "function repeatStringNumTimes(str, num) {\n  let result = \"\";\n\n  for (let i = 0; i < num; i++) {\n    result += str;\n  }\n\n  return result;\n}"
        }
      ]
    },
    {
      "title": "Build A Traffic Light Sequencer",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1384,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const config1 = {\n  fault: false,\n  phases: [\n    { color: \"green\", duration: 5 },\n    { color: \"yellow\", duration: 2 },\n    { color: \"red\", duration: 4 }\n  ]\n};\n\nconst config2 = {\n  fault: false,\n  phases: [\n    { color: \"red\", duration: 3 },\n    { color: \"yellow\", duration: -2 },\n    { color: \"green\", duration: 6 }\n  ]\n};\n\nconst config3 = {\n  fault: true,\n  phases: [\n    { color: \"green\", duration: 5 },\n    { color: \"yellow\", duration: 2 },\n    { color: \"red\", duration: 6 }\n  ]\n};\n\nconst config4 = {\n  fault: false,\n  phases: []\n};\n\n\nfunction runSequence(config, cycles) {\n  if (config.phases.length === 0) {\n    console.log(\"No phases found\");\n    return;\n  }\n\n  if (config.fault === true) {\n    console.log(\"Faulted phase!\");\n    return;\n  }\n\n  for (let i = 0; i < cycles; i++) {\n    for (const phase of config.phases) {\n      if (phase.duration <= 0) {\n        console.log(\"Invalid phase detected\");\n      } else {\n        console.log(\n          `Switching to ${phase.color} for ${phase.duration} s`\n        );\n      }\n    }\n  }\n}\n\nfunction generateTimeline(config, cycles) {\n  const timeline = [];\n  let elapsedTime = 0;\n\n  for (let i = 0; i < cycles; i++) {\n    for (const phase of config.phases) {\n      elapsedTime += phase.duration;\n      timeline.push(elapsedTime);\n    }\n  }\n\n  return timeline;\n}\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-traffic-light-sequencer.js",
      "files": [
        {
          "name": "build-a-traffic-light-sequencer.js",
          "language": "javascript",
          "code": "const config1 = {\n  fault: false,\n  phases: [\n    { color: \"green\", duration: 5 },\n    { color: \"yellow\", duration: 2 },\n    { color: \"red\", duration: 4 }\n  ]\n};\n\nconst config2 = {\n  fault: false,\n  phases: [\n    { color: \"red\", duration: 3 },\n    { color: \"yellow\", duration: -2 },\n    { color: \"green\", duration: 6 }\n  ]\n};\n\nconst config3 = {\n  fault: true,\n  phases: [\n    { color: \"green\", duration: 5 },\n    { color: \"yellow\", duration: 2 },\n    { color: \"red\", duration: 6 }\n  ]\n};\n\nconst config4 = {\n  fault: false,\n  phases: []\n};\n\n\nfunction runSequence(config, cycles) {\n  if (config.phases.length === 0) {\n    console.log(\"No phases found\");\n    return;\n  }\n\n  if (config.fault === true) {\n    console.log(\"Faulted phase!\");\n    return;\n  }\n\n  for (let i = 0; i < cycles; i++) {\n    for (const phase of config.phases) {\n      if (phase.duration <= 0) {\n        console.log(\"Invalid phase detected\");\n      } else {\n        console.log(\n          `Switching to ${phase.color} for ${phase.duration} s`\n        );\n      }\n    }\n  }\n}\n\nfunction generateTimeline(config, cycles) {\n  const timeline = [];\n  let elapsedTime = 0;\n\n  for (let i = 0; i < cycles; i++) {\n    for (const phase of config.phases) {\n      elapsedTime += phase.duration;\n      timeline.push(elapsedTime);\n    }\n  }\n\n  return timeline;\n}\n"
        }
      ]
    },
    {
      "title": "Build A Wildlife Tracker",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1099,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const tiger = {\n  species: \"Tiger\",\n  age: 5,\n  isEndangered: true\n};\n\nconst elephant = {\n  species: \"Elephant\",\n  age: 10,\n  isEndangered: true\n};\n\nconst getSpecies = (animal) => {\n  return animal.species;\n};\n\nconsole.log(getSpecies(tiger));\n\nconst getAge = (animal) => {\n  return animal.age;\n};\n\nconsole.log(getAge(tiger));\n\nconst addHabitat = (animal, habitat) => {\n  animal.habitat = habitat;\n  return animal;\n};\n\nconsole.log(addHabitat(tiger, \"Rainforest\"));\n\nconst updateAge = (animal, newAge) => {\n  animal.age = newAge;\n  return animal;\n};\n\nconsole.log(updateAge(elephant, 12));\n\nconst removeEndangeredStatus = (animal) => {\n  delete animal.isEndangered;\n  return animal;\n};\n\nconsole.log(removeEndangeredStatus(tiger));\n\nconst hasHabitat = (animal) => {\n  return animal.hasOwnProperty(\"habitat\");\n};\n\nconsole.log(hasHabitat(tiger));\nconsole.log(hasHabitat(elephant));\n\nfunction getProperty(animal, propertyName) {\n  return animal[propertyName];\n}\n\nconsole.log(getProperty(tiger, \"species\"));\nconsole.log(getProperty(elephant, \"age\"));",
      "path": "Front-End Development Libraries/JavaScript/build-a-wildlife-tracker.js",
      "files": [
        {
          "name": "build-a-wildlife-tracker.js",
          "language": "javascript",
          "code": "const tiger = {\n  species: \"Tiger\",\n  age: 5,\n  isEndangered: true\n};\n\nconst elephant = {\n  species: \"Elephant\",\n  age: 10,\n  isEndangered: true\n};\n\nconst getSpecies = (animal) => {\n  return animal.species;\n};\n\nconsole.log(getSpecies(tiger));\n\nconst getAge = (animal) => {\n  return animal.age;\n};\n\nconsole.log(getAge(tiger));\n\nconst addHabitat = (animal, habitat) => {\n  animal.habitat = habitat;\n  return animal;\n};\n\nconsole.log(addHabitat(tiger, \"Rainforest\"));\n\nconst updateAge = (animal, newAge) => {\n  animal.age = newAge;\n  return animal;\n};\n\nconsole.log(updateAge(elephant, 12));\n\nconst removeEndangeredStatus = (animal) => {\n  delete animal.isEndangered;\n  return animal;\n};\n\nconsole.log(removeEndangeredStatus(tiger));\n\nconst hasHabitat = (animal) => {\n  return animal.hasOwnProperty(\"habitat\");\n};\n\nconsole.log(hasHabitat(tiger));\nconsole.log(hasHabitat(elephant));\n\nfunction getProperty(animal, propertyName) {\n  return animal[propertyName];\n}\n\nconsole.log(getProperty(tiger, \"species\"));\nconsole.log(getProperty(elephant, \"age\"));"
        }
      ]
    },
    {
      "title": "Build A Word Counter",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 612,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function printCharacters(str) {\n  for (const char of str) {\n    console.log(char);\n  }\n}\nprintCharacters(\"hello\");\n\nfunction getMatchedWordCount(sentence, match) {\n  let count = 0;\n  \n  for (const word of sentence) {\n    if (word === match) {\n      count++;\n    }\n    console.log(`Checking \"${word}\" against \"${match}\" | Running count: ${count}`);\n  }\n  \n  return count;\n}\n\nconsole.log(\n  getMatchedWordCount(\n    [\"I\", \"really\", \"really\", \"really\", \"like\", \"to\", \"code\"],\n    \"really\"\n  )\n);\n\nconsole.log(getMatchedWordCount([\"Do\", \"not\", \"fear\", \"the\", \"dandy\", \"lion\"], \"dandy\"));\n",
      "path": "Front-End Development Libraries/JavaScript/build-a-word-counter.js",
      "files": [
        {
          "name": "build-a-word-counter.js",
          "language": "javascript",
          "code": "function printCharacters(str) {\n  for (const char of str) {\n    console.log(char);\n  }\n}\nprintCharacters(\"hello\");\n\nfunction getMatchedWordCount(sentence, match) {\n  let count = 0;\n  \n  for (const word of sentence) {\n    if (word === match) {\n      count++;\n    }\n    console.log(`Checking \"${word}\" against \"${match}\" | Running count: ${count}`);\n  }\n  \n  return count;\n}\n\nconsole.log(\n  getMatchedWordCount(\n    [\"I\", \"really\", \"really\", \"really\", \"like\", \"to\", \"code\"],\n    \"really\"\n  )\n);\n\nconsole.log(getMatchedWordCount([\"Do\", \"not\", \"fear\", \"the\", \"dandy\", \"lion\"], \"dandy\"));\n"
        }
      ]
    },
    {
      "title": "Build Check Function",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 104,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function booWho(bool) {\n  if (typeof bool === 'boolean') {\n    return true;\n  }\n  return false;\n}\n",
      "path": "Front-End Development Libraries/JavaScript/build-check-function.js",
      "files": [
        {
          "name": "build-check-function.js",
          "language": "javascript",
          "code": "function booWho(bool) {\n  if (typeof bool === 'boolean') {\n    return true;\n  }\n  return false;\n}\n"
        }
      ]
    },
    {
      "title": "Building A Longest Word Finder App",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 465,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function findLongestWordLength(str) {\n  const words = str.split(\" \");\n  let longestLength = 0;\n\n  for (const word of words) {\n    if (word.length > longestLength) {\n      longestLength = word.length;\n    }\n  }\n\n  return longestLength;\n}\n\nconsole.log(findLongestWordLength(\"The quick brown fox jumped over the lazy dog\")); \nconsole.log(findLongestWordLength(\"May the force be with you\"));\nconsole.log(findLongestWordLength(\"Google do a barrel roll\"));",
      "path": "Front-End Development Libraries/JavaScript/building-a-longest-word-finder-app.js",
      "files": [
        {
          "name": "building-a-longest-word-finder-app.js",
          "language": "javascript",
          "code": "function findLongestWordLength(str) {\n  const words = str.split(\" \");\n  let longestLength = 0;\n\n  for (const word of words) {\n    if (word.length > longestLength) {\n      longestLength = word.length;\n    }\n  }\n\n  return longestLength;\n}\n\nconsole.log(findLongestWordLength(\"The quick brown fox jumped over the lazy dog\")); \nconsole.log(findLongestWordLength(\"May the force be with you\"));\nconsole.log(findLongestWordLength(\"Google do a barrel roll\"));"
        }
      ]
    },
    {
      "title": "Fundamentals",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 1603,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "// Build a String Inverter\nfunction reverseString(str) {\n  return str.split(\"\").reverse().join(\"\");\n}\n// Build the Largest Number Finder\nfunction largestOfAll(arr) {\n  return arr.map(subArr => Math.max(...subArr));\n}\n// Build a First Element Finder\nfunction findElement(arr, func) {\n  return arr.find(func);\n}\n// Implement the Slice and Splice Algorithm\nfunction frankenSplice(arr1, arr2, n) {\n  const result = [...arr2];\n  result.splice(n, 0, ...arr1);\n  return result;\n}\n// Build a Pyramid Generator\nfunction pyramid(char, rows, inverted) {\n  let result = \"\\n\";\n\n  for (let i = 0; i < rows; i++) {\n    const spaces = inverted ? i : rows - i - 1;\n    const chars = inverted ? 2 * (rows - i) - 1 : 2 * i + 1;\n\n    result += \" \".repeat(spaces) + char.repeat(chars) + \"\\n\";\n  }\n\n  return result;\n}\n// Build a Gradebook Application\nfunction getAverage(scores) {\n  const sum = scores.reduce((total, score) => total + score, 0);\n  return sum / scores.length;\n}\n\nfunction getGrade(score) {\n  if (score === 100) return \"A+\";\n  if (score >= 90) return \"A\";\n  if (score >= 80) return \"B\";\n  if (score >= 70) return \"C\";\n  if (score >= 60) return \"D\";\n  return \"F\";\n}\n\nfunction hasPassingGrade(score) {\n  return getGrade(score) !== \"F\";\n}\n\nfunction studentMsg(totalScores, studentScore) {\n  const average = getAverage(totalScores);\n  const grade = getGrade(studentScore);\n  const status = hasPassingGrade(studentScore)\n    ? \"You passed the course.\"\n    : \"You failed the course.\";\n\n  return `Class average: ${average}. Your grade: ${grade}. ${status}`;\n}",
      "path": "Front-End Development Libraries/JavaScript/fundamentals.js",
      "files": [
        {
          "name": "fundamentals.js",
          "language": "javascript",
          "code": "// Build a String Inverter\nfunction reverseString(str) {\n  return str.split(\"\").reverse().join(\"\");\n}\n// Build the Largest Number Finder\nfunction largestOfAll(arr) {\n  return arr.map(subArr => Math.max(...subArr));\n}\n// Build a First Element Finder\nfunction findElement(arr, func) {\n  return arr.find(func);\n}\n// Implement the Slice and Splice Algorithm\nfunction frankenSplice(arr1, arr2, n) {\n  const result = [...arr2];\n  result.splice(n, 0, ...arr1);\n  return result;\n}\n// Build a Pyramid Generator\nfunction pyramid(char, rows, inverted) {\n  let result = \"\\n\";\n\n  for (let i = 0; i < rows; i++) {\n    const spaces = inverted ? i : rows - i - 1;\n    const chars = inverted ? 2 * (rows - i) - 1 : 2 * i + 1;\n\n    result += \" \".repeat(spaces) + char.repeat(chars) + \"\\n\";\n  }\n\n  return result;\n}\n// Build a Gradebook Application\nfunction getAverage(scores) {\n  const sum = scores.reduce((total, score) => total + score, 0);\n  return sum / scores.length;\n}\n\nfunction getGrade(score) {\n  if (score === 100) return \"A+\";\n  if (score >= 90) return \"A\";\n  if (score >= 80) return \"B\";\n  if (score >= 70) return \"C\";\n  if (score >= 60) return \"D\";\n  return \"F\";\n}\n\nfunction hasPassingGrade(score) {\n  return getGrade(score) !== \"F\";\n}\n\nfunction studentMsg(totalScores, studentScore) {\n  const average = getAverage(totalScores);\n  const grade = getGrade(studentScore);\n  const status = hasPassingGrade(studentScore)\n    ? \"You passed the course.\"\n    : \"You failed the course.\";\n\n  return `Class average: ${average}. Your grade: ${grade}. ${status}`;\n}"
        }
      ]
    },
    {
      "title": "Implement A Chunky Monkey Algorithm",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 298,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function chunkArrayInGroups(arr, size) {\n  let chunks = [];\n\n  for (let i = 0; i < arr.length; i += size) {\n    chunks.push(arr.slice(i, i + size));\n  }\n\n  return chunks;\n}\n\nconsole.log(chunkArrayInGroups([\"a\", \"b\", \"c\", \"d\"], 2));\nconsole.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 3));",
      "path": "Front-End Development Libraries/JavaScript/implement-a-chunky-monkey-algorithm.js",
      "files": [
        {
          "name": "implement-a-chunky-monkey-algorithm.js",
          "language": "javascript",
          "code": "function chunkArrayInGroups(arr, size) {\n  let chunks = [];\n\n  for (let i = 0; i < arr.length; i += size) {\n    chunks.push(arr.slice(i, i + size));\n  }\n\n  return chunks;\n}\n\nconsole.log(chunkArrayInGroups([\"a\", \"b\", \"c\", \"d\"], 2));\nconsole.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 3));"
        }
      ]
    },
    {
      "title": "Implement The Mutations Algorithm",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 317,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function mutation(arr) {\n  const first = arr[0].toLowerCase();\n  const second = arr[1].toLowerCase();\n\n  for (const letter of second) {\n    if (!first.includes(letter)) {\n      return false;\n    }\n  }\n\n  return true;\n}\n\nconsole.log(mutation([\"hello\", \"hey\"]));\nconsole.log(mutation([\"hello\", \"Hello\"]));",
      "path": "Front-End Development Libraries/JavaScript/implement-the-mutations-algorithm.js",
      "files": [
        {
          "name": "implement-the-mutations-algorithm.js",
          "language": "javascript",
          "code": "function mutation(arr) {\n  const first = arr[0].toLowerCase();\n  const second = arr[1].toLowerCase();\n\n  for (const letter of second) {\n    if (!first.includes(letter)) {\n      return false;\n    }\n  }\n\n  return true;\n}\n\nconsole.log(mutation([\"hello\", \"hey\"]));\nconsole.log(mutation([\"hello\", \"Hello\"]));"
        }
      ]
    },
    {
      "title": "Implement The Truncate String Algorithm",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 637,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function truncateString(str, num) {\n  if (str.length > num) {\n    // Check if the string length is greater than the specified number\n    return str.slice(0, num) + '...';\n  }\n  return str;\n}\n// Test the function\nconsole.log(truncateString('A-tisket a-tasket A green and yellow basket', 8));\n\nconsole.log(truncateString('Peter Piper picked a peck of pickled peppers', 11));\n\nconsole.log(\n  truncateString(\n    'A-tisket a-tasket A green and yellow basket',\n    'A-tisket a-tasket A green and yellow basket'.length,\n  ),\n);\n\nconsole.log(truncateString('A-', 1));\n\nconsole.log(truncateString('Absolutely Longer', 2));\n",
      "path": "Front-End Development Libraries/JavaScript/implement-the-truncate-string-algorithm.js",
      "files": [
        {
          "name": "implement-the-truncate-string-algorithm.js",
          "language": "javascript",
          "code": "function truncateString(str, num) {\n  if (str.length > num) {\n    // Check if the string length is greater than the specified number\n    return str.slice(0, num) + '...';\n  }\n  return str;\n}\n// Test the function\nconsole.log(truncateString('A-tisket a-tasket A green and yellow basket', 8));\n\nconsole.log(truncateString('Peter Piper picked a peck of pickled peppers', 11));\n\nconsole.log(\n  truncateString(\n    'A-tisket a-tasket A green and yellow basket',\n    'A-tisket a-tasket A green and yellow basket'.length,\n  ),\n);\n\nconsole.log(truncateString('A-', 1));\n\nconsole.log(truncateString('Absolutely Longer', 2));\n"
        }
      ]
    },
    {
      "title": "Other Leap Year Calculator",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "JavaScript",
      "language": "javascript",
      "size": 312,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "function isLeapYear(year) {\n  if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {\n    return `${year} is a leap year.`;\n  } else {\n    return `${year} is not a leap year.`;\n  }\n}\n// Example usage\nlet year = 2024;\n\nlet result = isLeapYear(year);\n// Output the result\nconsole.log(result);\n",
      "path": "Front-End Development Libraries/JavaScript/other-leap-year-calculator.js",
      "files": [
        {
          "name": "other-leap-year-calculator.js",
          "language": "javascript",
          "code": "function isLeapYear(year) {\n  if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {\n    return `${year} is a leap year.`;\n  } else {\n    return `${year} is not a leap year.`;\n  }\n}\n// Example usage\nlet year = 2024;\n\nlet result = isLeapYear(year);\n// Output the result\nconsole.log(result);\n"
        }
      ]
    },
    {
      "title": "Buiild A Reusable Mega Navbar",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 872,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "export const Navbar = () => {\n  const [isOpen, setIsOpen] = React.useState(false);\n\n  return (\n    <nav className=\"navbar\">\n      <ul>\n        <li className=\"nav-item\">\n          <a href=\"#\">Dashboard</a>\n        </li>\n\n        <li className=\"nav-item\">\n          <a href=\"#\">Widgets</a>\n        </li>\n\n        <li className=\"nav-item\">\n          <button aria-expanded={isOpen ? 'true' : 'false'} onClick={() => setIsOpen(!isOpen)}>\n            Apps\n          </button>\n\n          <ul className={`sub-menu ${isOpen ? 'sub-menu--open' : ''}`} aria-label=\"Apps\">\n            <li>\n              <a href=\"#\">Calendar</a>\n            </li>\n            <li>\n              <a href=\"#\">Chat</a>\n            </li>\n            <li>\n              <a href=\"#\">Email</a>\n            </li>\n          </ul>\n        </li>\n      </ul>\n    </nav>\n  );\n};\n",
      "path": "Front-End Development Libraries/React/buiild-a-reusable-mega-navbar.jsx",
      "files": [
        {
          "name": "buiild-a-reusable-mega-navbar.jsx",
          "language": "jsx",
          "code": "export const Navbar = () => {\n  const [isOpen, setIsOpen] = React.useState(false);\n\n  return (\n    <nav className=\"navbar\">\n      <ul>\n        <li className=\"nav-item\">\n          <a href=\"#\">Dashboard</a>\n        </li>\n\n        <li className=\"nav-item\">\n          <a href=\"#\">Widgets</a>\n        </li>\n\n        <li className=\"nav-item\">\n          <button aria-expanded={isOpen ? 'true' : 'false'} onClick={() => setIsOpen(!isOpen)}>\n            Apps\n          </button>\n\n          <ul className={`sub-menu ${isOpen ? 'sub-menu--open' : ''}`} aria-label=\"Apps\">\n            <li>\n              <a href=\"#\">Calendar</a>\n            </li>\n            <li>\n              <a href=\"#\">Chat</a>\n            </li>\n            <li>\n              <a href=\"#\">Email</a>\n            </li>\n          </ul>\n        </li>\n      </ul>\n    </nav>\n  );\n};\n"
        }
      ]
    },
    {
      "title": "Build A Superhero Application Form",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 2647,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const { useState } = React;\n\nexport const SuperheroForm = () => {\n  \n  const powerSourceOptions = [\n    'Bitten by a strange creature',\n    'Radioactive exposure',\n    'Science experiment',\n    'Alien heritage',\n    'Ancient artifact discovery',\n    'Other'\n  ];\n  \n  const powersOptions = [\n    'Super Strength',\n    'Super Speed',\n    'Flight',\n    'Invisibility',\n    'Telekinesis',\n    'Other'\n  ];\n  \n  const [heroName, setHeroName] = useState('');\n  const [realName, setRealName] = useState('');\n  const [powerSource, setPowerSource] = useState('');\n  const [powers, setPowers] = useState([]);\n  \n  const handlePowersChange = e => {\n    const { value, checked } = e.target;\n    setPowers(checked ? [...powers, value] : powers.filter(p => p !== value));\n  };\n  \n  return (\n    <div className='form-wrap'>\n      <h2>Superhero Application Form</h2>\n      <p>Please complete all fields</p>\n       <form method='post' action='https://superhero-application-form.freecodecamp.org'>\n        <div className='section'>\n          <label>\n            Hero Name\n            <input\n              type='text'\n              value={heroName}\n              onChange={e => setHeroName(e.target.value)}\n            />\n          </label>\n          <label>\n            Real Name\n            <input\n              type='password'\n              value={realName}\n              onChange={e => setRealName(e.target.value)}\n            />\n          </label>\n        </div>\n        <label className='section column'>\n          How did you get your powers?\n          <select value={powerSource} onChange={e => setPowerSource(e.target.value)}>\n            <option value=''>\n              Select one\n            </option>\n            {powerSourceOptions.map(source => (\n              <option key={source} value={source}>\n                {source}\n              </option>\n            ))}\n          </select>\n        </label>\n        <label className='section column'>\n          List your powers (select all that apply):\n          \n          {powersOptions.map(power => (\n            <label key={power}>\n              <input\n                type='checkbox'\n                value={power}\n                checked={powers.includes(power)}\n                onChange={handlePowersChange}\n              />\n              <span>{power}</span>\n            </label>\n          ))}\n        </label>\n        \n<button\n  className=\"submit-btn\"\n  type=\"submit\"\n  disabled={!heroName || !realName || !powerSource || powers.length === 0}\n>\n  Join the League\n</button>\n\n      </form>\n    </div>\n  );\n};",
      "path": "Front-End Development Libraries/React/build a-superhero-application-form.jsx",
      "files": [
        {
          "name": "build a-superhero-application-form.jsx",
          "language": "jsx",
          "code": "const { useState } = React;\n\nexport const SuperheroForm = () => {\n  \n  const powerSourceOptions = [\n    'Bitten by a strange creature',\n    'Radioactive exposure',\n    'Science experiment',\n    'Alien heritage',\n    'Ancient artifact discovery',\n    'Other'\n  ];\n  \n  const powersOptions = [\n    'Super Strength',\n    'Super Speed',\n    'Flight',\n    'Invisibility',\n    'Telekinesis',\n    'Other'\n  ];\n  \n  const [heroName, setHeroName] = useState('');\n  const [realName, setRealName] = useState('');\n  const [powerSource, setPowerSource] = useState('');\n  const [powers, setPowers] = useState([]);\n  \n  const handlePowersChange = e => {\n    const { value, checked } = e.target;\n    setPowers(checked ? [...powers, value] : powers.filter(p => p !== value));\n  };\n  \n  return (\n    <div className='form-wrap'>\n      <h2>Superhero Application Form</h2>\n      <p>Please complete all fields</p>\n       <form method='post' action='https://superhero-application-form.freecodecamp.org'>\n        <div className='section'>\n          <label>\n            Hero Name\n            <input\n              type='text'\n              value={heroName}\n              onChange={e => setHeroName(e.target.value)}\n            />\n          </label>\n          <label>\n            Real Name\n            <input\n              type='password'\n              value={realName}\n              onChange={e => setRealName(e.target.value)}\n            />\n          </label>\n        </div>\n        <label className='section column'>\n          How did you get your powers?\n          <select value={powerSource} onChange={e => setPowerSource(e.target.value)}>\n            <option value=''>\n              Select one\n            </option>\n            {powerSourceOptions.map(source => (\n              <option key={source} value={source}>\n                {source}\n              </option>\n            ))}\n          </select>\n        </label>\n        <label className='section column'>\n          List your powers (select all that apply):\n          \n          {powersOptions.map(power => (\n            <label key={power}>\n              <input\n                type='checkbox'\n                value={power}\n                checked={powers.includes(power)}\n                onChange={handlePowersChange}\n              />\n              <span>{power}</span>\n            </label>\n          ))}\n        </label>\n        \n<button\n  className=\"submit-btn\"\n  type=\"submit\"\n  disabled={!heroName || !realName || !powerSource || powers.length === 0}\n>\n  Join the League\n</button>\n\n      </form>\n    </div>\n  );\n};"
        }
      ]
    },
    {
      "title": "Build A Color Picked App",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 392,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const { useState } = React;\n\nexport const ColorPicker = () => {\n  const [color, setColor] = useState(\"#ffffff\");\n\n  return (\n    <div\n      id=\"color-picker-container\"\n      style={{ backgroundColor: color }}\n    >\n      <input\n        id=\"color-input\"\n        type=\"color\"\n        value={color}\n        onChange={(e) => setColor(e.target.value)}\n      />\n    </div>\n  );\n};",
      "path": "Front-End Development Libraries/React/build-a-color-picked-app.jsx",
      "files": [
        {
          "name": "build-a-color-picked-app.jsx",
          "language": "jsx",
          "code": "const { useState } = React;\n\nexport const ColorPicker = () => {\n  const [color, setColor] = useState(\"#ffffff\");\n\n  return (\n    <div\n      id=\"color-picker-container\"\n      style={{ backgroundColor: color }}\n    >\n      <input\n        id=\"color-input\"\n        type=\"color\"\n        value={color}\n        onChange={(e) => setColor(e.target.value)}\n      />\n    </div>\n  );\n};"
        }
      ]
    },
    {
      "title": "Build A Fruit Search App",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 1358,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const { useState, useEffect } = React;\n\nexport function FruitsSearch() {\n  const [query, setQuery] = useState('');\n  const [results, setResults] = useState([]);\n  \n  function handleSubmit(e) {\n    e.preventDefault();\n  }\n  \n  useEffect(() => {\n    if (query.trim() === '') {\n      setResults([]);\n      return;\n    }\n    const timeoutId = setTimeout(async () => {\n      try {\n        const response = await fetch(`https://fruit-search.freecodecamp.rocks/api/fruits?q=${query}`);\n        const data = await response.json();\n        setResults(data.map(fruit => fruit.name));\n      } catch (error) {\n        console.error(\"Error fetching data:\", error);\n      }\n    }, 700);\n    \n    return () => clearTimeout(timeoutId);    \n  }, [query]);\n  \n  return (\n    <div id=\"search-container\">\n      <form onSubmit={handleSubmit}>\n        <label htmlFor=\"search-input\">Search for fruits:</label>\n        <input\n          id=\"search-input\"\n          type=\"search\"\n          value={query}\n          onChange={(e) => setQuery(e.target.value)}\n        />\n      </form>\n      <div id=\"results\">\n        {results.length > 0 ? (\n          results.map(item => (\n            <p key={item} className=\"result-item\">{item}</p>\n          ))\n        ) : (\n          <p>No results found</p>\n        )}\n      </div>\n    </div>\n  );\n}",
      "path": "Front-End Development Libraries/React/build-a-fruit-search-app.jsx",
      "files": [
        {
          "name": "build-a-fruit-search-app.jsx",
          "language": "jsx",
          "code": "const { useState, useEffect } = React;\n\nexport function FruitsSearch() {\n  const [query, setQuery] = useState('');\n  const [results, setResults] = useState([]);\n  \n  function handleSubmit(e) {\n    e.preventDefault();\n  }\n  \n  useEffect(() => {\n    if (query.trim() === '') {\n      setResults([]);\n      return;\n    }\n    const timeoutId = setTimeout(async () => {\n      try {\n        const response = await fetch(`https://fruit-search.freecodecamp.rocks/api/fruits?q=${query}`);\n        const data = await response.json();\n        setResults(data.map(fruit => fruit.name));\n      } catch (error) {\n        console.error(\"Error fetching data:\", error);\n      }\n    }, 700);\n    \n    return () => clearTimeout(timeoutId);    \n  }, [query]);\n  \n  return (\n    <div id=\"search-container\">\n      <form onSubmit={handleSubmit}>\n        <label htmlFor=\"search-input\">Search for fruits:</label>\n        <input\n          id=\"search-input\"\n          type=\"search\"\n          value={query}\n          onChange={(e) => setQuery(e.target.value)}\n        />\n      </form>\n      <div id=\"results\">\n        {results.length > 0 ? (\n          results.map(item => (\n            <p key={item} className=\"result-item\">{item}</p>\n          ))\n        ) : (\n          <p>No results found</p>\n        )}\n      </div>\n    </div>\n  );\n}"
        }
      ]
    },
    {
      "title": "Build A Moon Board",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 1224,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "export function MoodBoardItem({ color, image, description }) {\n  return (\n    <div className=\"mood-board-item\" style={{ backgroundColor: color }}>\n      <img className=\"mood-board-image\" src={image} alt={description} />\n      <h3 className=\"mood-board-text\">{description}</h3>\n    </div>\n  );\n}\n\nexport function MoodBoard() {\n  return (\n    <div>\n      <h1 className=\"mood-board-heading\">Destination Mood Board</h1>\n\n      <div className=\"mood-board\">\n        <MoodBoardItem\n          color=\"#E8F5E9\"\n          image=\"https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg\" // That's image can to be visible in freecodecamp.org\n          description=\"Beautiful Nature Pathway\"\n        />\n\n        <MoodBoardItem\n          color=\"#E3F2FD\"\n          image=\"https://cdn.freecodecamp.org/curriculum/labs/shore.jpg\" // That's image can to be visible in freecodecamp.org\n          description=\"Peaceful Ocean Shore\"\n        />\n\n        <MoodBoardItem\n          color=\"#FFF3E0\"\n          image=\"https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg\" // That's image can to be visible in freecodecamp.org\n          description=\"Explore Santorini\"\n        />\n      </div>\n    </div>\n  );\n}\n",
      "path": "Front-End Development Libraries/React/build-a-moon-board.jsx",
      "files": [
        {
          "name": "build-a-moon-board.jsx",
          "language": "jsx",
          "code": "export function MoodBoardItem({ color, image, description }) {\n  return (\n    <div className=\"mood-board-item\" style={{ backgroundColor: color }}>\n      <img className=\"mood-board-image\" src={image} alt={description} />\n      <h3 className=\"mood-board-text\">{description}</h3>\n    </div>\n  );\n}\n\nexport function MoodBoard() {\n  return (\n    <div>\n      <h1 className=\"mood-board-heading\">Destination Mood Board</h1>\n\n      <div className=\"mood-board\">\n        <MoodBoardItem\n          color=\"#E8F5E9\"\n          image=\"https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg\" // That's image can to be visible in freecodecamp.org\n          description=\"Beautiful Nature Pathway\"\n        />\n\n        <MoodBoardItem\n          color=\"#E3F2FD\"\n          image=\"https://cdn.freecodecamp.org/curriculum/labs/shore.jpg\" // That's image can to be visible in freecodecamp.org\n          description=\"Peaceful Ocean Shore\"\n        />\n\n        <MoodBoardItem\n          color=\"#FFF3E0\"\n          image=\"https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg\" // That's image can to be visible in freecodecamp.org\n          description=\"Explore Santorini\"\n        />\n      </div>\n    </div>\n  );\n}\n"
        }
      ]
    },
    {
      "title": "Build A One Time Password Generator",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 1379,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "\nconst { useState, useEffect, useRef } = React;\n\nexport function OTPGenerator() {\n  const [otp, setOtp] = useState(\"\");\n  const [timeLeft, setTimeLeft] = useState(0);\n  const [hasGenerated, setHasGenerated] = useState(false);\n\n  const timerRef = useRef(null);\n\n  const generateOTP = () => {\n    const newOTP = Math.floor(\n      100000 + Math.random() * 900000\n    ).toString();\n\n    setOtp(newOTP);\n    setTimeLeft(5);\n    setHasGenerated(true);\n  };\n\n  useEffect(() => {\n    if (timeLeft <= 0) {\n      return;\n    }\n\n    timerRef.current = setTimeout(() => {\n      setTimeLeft((prevTime) => prevTime - 1);\n    }, 1000);\n\n    return () => {\n      clearTimeout(timerRef.current);\n    };\n  }, [timeLeft]);\n\n  return (\n    <div className=\"container\">\n      <h1 id=\"otp-title\">OTP Generator</h1>\n\n      <h2 id=\"otp-display\">\n        {otp\n          ? otp\n          : \"Click 'Generate OTP' to get a code\"}\n      </h2>\n\n      <p id=\"otp-timer\" aria-live=\"polite\">\n        {timeLeft > 0\n          ? `Expires in: ${timeLeft} seconds`\n          : hasGenerated\n          ? \"OTP expired. Click the button to generate a new OTP.\"\n          : \"\"}\n      </p>\n\n      <button\n        id=\"generate-otp-button\"\n        onClick={generateOTP}\n        disabled={timeLeft > 0}\n      >\n        Generate OTP\n      </button>\n    </div>\n  );\n}\n",
      "path": "Front-End Development Libraries/React/build-a-one-time-password-generator.jsx",
      "files": [
        {
          "name": "build-a-one-time-password-generator.jsx",
          "language": "jsx",
          "code": "\nconst { useState, useEffect, useRef } = React;\n\nexport function OTPGenerator() {\n  const [otp, setOtp] = useState(\"\");\n  const [timeLeft, setTimeLeft] = useState(0);\n  const [hasGenerated, setHasGenerated] = useState(false);\n\n  const timerRef = useRef(null);\n\n  const generateOTP = () => {\n    const newOTP = Math.floor(\n      100000 + Math.random() * 900000\n    ).toString();\n\n    setOtp(newOTP);\n    setTimeLeft(5);\n    setHasGenerated(true);\n  };\n\n  useEffect(() => {\n    if (timeLeft <= 0) {\n      return;\n    }\n\n    timerRef.current = setTimeout(() => {\n      setTimeLeft((prevTime) => prevTime - 1);\n    }, 1000);\n\n    return () => {\n      clearTimeout(timerRef.current);\n    };\n  }, [timeLeft]);\n\n  return (\n    <div className=\"container\">\n      <h1 id=\"otp-title\">OTP Generator</h1>\n\n      <h2 id=\"otp-display\">\n        {otp\n          ? otp\n          : \"Click 'Generate OTP' to get a code\"}\n      </h2>\n\n      <p id=\"otp-timer\" aria-live=\"polite\">\n        {timeLeft > 0\n          ? `Expires in: ${timeLeft} seconds`\n          : hasGenerated\n          ? \"OTP expired. Click the button to generate a new OTP.\"\n          : \"\"}\n      </p>\n\n      <button\n        id=\"generate-otp-button\"\n        onClick={generateOTP}\n        disabled={timeLeft > 0}\n      >\n        Generate OTP\n      </button>\n    </div>\n  );\n}\n"
        }
      ]
    },
    {
      "title": "Build A Reusable Footer",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 428,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "// A reusable footer component\nexport const Footer = () => {\n  return (\n    <footer>\n      <ul>\n        <li></li>\n        <li></li>\n      </ul>\n\n      <ul>\n        <li></li>\n        <li></li>\n      </ul>\n\n      <ul>\n        <li></li>\n        <li></li>\n      </ul>\n\n      <p>©</p>\n      <a href=\"#contact\">contact</a>\n      <a href=\"#top\">top</a>\n      <a href=\"#final\">final</a>\n    </footer>\n  );\n};\n",
      "path": "Front-End Development Libraries/React/build-a-reusable-footer.jsx",
      "files": [
        {
          "name": "build-a-reusable-footer.jsx",
          "language": "jsx",
          "code": "// A reusable footer component\nexport const Footer = () => {\n  return (\n    <footer>\n      <ul>\n        <li></li>\n        <li></li>\n      </ul>\n\n      <ul>\n        <li></li>\n        <li></li>\n      </ul>\n\n      <ul>\n        <li></li>\n        <li></li>\n      </ul>\n\n      <p>©</p>\n      <a href=\"#contact\">contact</a>\n      <a href=\"#top\">top</a>\n      <a href=\"#final\">final</a>\n    </footer>\n  );\n};\n"
        }
      ]
    },
    {
      "title": "Build A Reusable Profile Card Component",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 1016,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "export function Card({ name, title, bio }) {\n  return (\n    <div className=\"card\">\n      <h2>{name}</h2>\n      <p className=\"card-title\">{title}</p>\n      <p>{bio}</p>\n    </div>\n  );\n}\n\nexport function App() {\n  const profiles = [\n    {\n      id: 1,\n      name: 'Mark',\n      title: 'Front-End developer',\n      bio: 'I like to work with different front-end technologies and play video games.',\n    },\n    {\n      id: 2,\n      name: 'Tiffany',\n      title: 'Engineering manager',\n      bio: 'I have worked in tech for 15 years and love to help people grow in this industry.',\n    },\n    {\n      id: 3,\n      name: 'Doug',\n      title: 'Back-End developer',\n      bio: 'I have been a software developer for over 20 years and I love working with Go and Rust.',\n    },\n  ];\n  return (\n    <div className=\"flex-container\">\n      {profiles.map((profile) => (\n        <Card key={profile.id} name={profile.name} title={profile.title} bio={profile.bio} />\n      ))}\n    </div>\n  );\n}\n",
      "path": "Front-End Development Libraries/React/build-a-reusable-profile-card-component.jsx",
      "files": [
        {
          "name": "build-a-reusable-profile-card-component.jsx",
          "language": "jsx",
          "code": "export function Card({ name, title, bio }) {\n  return (\n    <div className=\"card\">\n      <h2>{name}</h2>\n      <p className=\"card-title\">{title}</p>\n      <p>{bio}</p>\n    </div>\n  );\n}\n\nexport function App() {\n  const profiles = [\n    {\n      id: 1,\n      name: 'Mark',\n      title: 'Front-End developer',\n      bio: 'I like to work with different front-end technologies and play video games.',\n    },\n    {\n      id: 2,\n      name: 'Tiffany',\n      title: 'Engineering manager',\n      bio: 'I have worked in tech for 15 years and love to help people grow in this industry.',\n    },\n    {\n      id: 3,\n      name: 'Doug',\n      title: 'Back-End developer',\n      bio: 'I have been a software developer for over 20 years and I love working with Go and Rust.',\n    },\n  ];\n  return (\n    <div className=\"flex-container\">\n      {profiles.map((profile) => (\n        <Card key={profile.id} name={profile.name} title={profile.title} bio={profile.bio} />\n      ))}\n    </div>\n  );\n}\n"
        }
      ]
    },
    {
      "title": "Build A Toggle Text App",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 395,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "const { useState } = React;\nexport const ToggleApp = () => {\n const [isVisible, setIsVisible] = useState(false);\n const handleToggleVisibility = () => { setIsVisible(!isVisible); };\n return (<div id=\"toggle-container\"><button onClick={handleToggleVisibility} id=\"toggle-button\">{isVisible ? \"Hide\" : \"Show\"} Message</button>{isVisible && <p id=\"message\">I love freeCodeCamp!</p>}</div>);\n};",
      "path": "Front-End Development Libraries/React/build-a-toggle-text-app.jsx",
      "files": [
        {
          "name": "build-a-toggle-text-app.jsx",
          "language": "jsx",
          "code": "const { useState } = React;\nexport const ToggleApp = () => {\n const [isVisible, setIsVisible] = useState(false);\n const handleToggleVisibility = () => { setIsVisible(!isVisible); };\n return (<div id=\"toggle-container\"><button onClick={handleToggleVisibility} id=\"toggle-button\">{isVisible ? \"Hide\" : \"Show\"} Message</button>{isVisible && <p id=\"message\">I love freeCodeCamp!</p>}</div>);\n};"
        }
      ]
    },
    {
      "title": "Build An Event Rsvp",
      "track": "Front-End Development Libraries",
      "subcategory": "",
      "stack": "React",
      "language": "jsx",
      "size": 2573,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "\nconst { useState } = React;\n\nexport function EventRSVPForm() {\n  const [name, setName] = useState('');\n  const [email, setEmail] = useState('');\n  const [attendees, setAttendees] = useState(1);\n  const [dietary, setDietary] = useState('');\n  const [additionalGuests, setAdditionalGuests] = useState(false);\n  const [submittedData, setSubmittedData] = useState(null);\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n\n    setSubmittedData({\n      name,\n      email,\n      attendees,\n      dietary,\n      additionalGuests\n    });\n  };\n\n  return (\n    <div className=\"form-wrap\">\n      <h2>Event RSVP Form</h2>\n      <p>Please complete the form below</p>\n\n      <form onSubmit={handleSubmit}>\n        <label>\n          Name:\n          <input\n            type=\"text\"\n            value={name}\n            onChange={(e) => setName(e.target.value)}\n            required\n          />\n        </label>\n\n        <label>\n          Email:\n          <input\n            type=\"email\"\n            value={email}\n            onChange={(e) => setEmail(e.target.value)}\n            required\n          />\n        </label>\n\n        <label>\n          Number of Attendees:\n          <input\n            type=\"number\"\n            min=\"1\"\n            value={attendees}\n            onChange={(e) => setAttendees(e.target.value)}\n            required\n          />\n        </label>\n\n        <label>\n          Dietary Preferences:\n          <input\n            type=\"text\"\n            value={dietary}\n            onChange={(e) => setDietary(e.target.value)}\n          />\n        </label>\n\n        <label>\n          Bringing Additional Guests?\n          <input\n            type=\"checkbox\"\n            checked={additionalGuests}\n            onChange={(e) =>\n              setAdditionalGuests(e.target.checked)\n            }\n          />\n        </label>\n\n        <button type=\"submit\">\n          Submit RSVP\n        </button>\n      </form>\n\n      {submittedData && (\n        <div className=\"confirmation\">\n          <h3>RSVP Submitted!</h3>\n\n          <p>Name: {submittedData.name}</p>\n          <p>Email: {submittedData.email}</p>\n          <p>\n            Number of attendees: {submittedData.attendees}\n          </p>\n          <p>\n            Dietary preferences: {submittedData.dietary || 'None'}\n          </p>\n          <p>\n            Bringing additional guests:{' '}\n            {submittedData.additionalGuests ? 'Yes' : 'No'}\n          </p>\n        </div>\n      )}\n    </div>\n  );\n}\n",
      "path": "Front-End Development Libraries/React/build-an-event-rsvp.jsx",
      "files": [
        {
          "name": "build-an-event-rsvp.jsx",
          "language": "jsx",
          "code": "\nconst { useState } = React;\n\nexport function EventRSVPForm() {\n  const [name, setName] = useState('');\n  const [email, setEmail] = useState('');\n  const [attendees, setAttendees] = useState(1);\n  const [dietary, setDietary] = useState('');\n  const [additionalGuests, setAdditionalGuests] = useState(false);\n  const [submittedData, setSubmittedData] = useState(null);\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n\n    setSubmittedData({\n      name,\n      email,\n      attendees,\n      dietary,\n      additionalGuests\n    });\n  };\n\n  return (\n    <div className=\"form-wrap\">\n      <h2>Event RSVP Form</h2>\n      <p>Please complete the form below</p>\n\n      <form onSubmit={handleSubmit}>\n        <label>\n          Name:\n          <input\n            type=\"text\"\n            value={name}\n            onChange={(e) => setName(e.target.value)}\n            required\n          />\n        </label>\n\n        <label>\n          Email:\n          <input\n            type=\"email\"\n            value={email}\n            onChange={(e) => setEmail(e.target.value)}\n            required\n          />\n        </label>\n\n        <label>\n          Number of Attendees:\n          <input\n            type=\"number\"\n            min=\"1\"\n            value={attendees}\n            onChange={(e) => setAttendees(e.target.value)}\n            required\n          />\n        </label>\n\n        <label>\n          Dietary Preferences:\n          <input\n            type=\"text\"\n            value={dietary}\n            onChange={(e) => setDietary(e.target.value)}\n          />\n        </label>\n\n        <label>\n          Bringing Additional Guests?\n          <input\n            type=\"checkbox\"\n            checked={additionalGuests}\n            onChange={(e) =>\n              setAdditionalGuests(e.target.checked)\n            }\n          />\n        </label>\n\n        <button type=\"submit\">\n          Submit RSVP\n        </button>\n      </form>\n\n      {submittedData && (\n        <div className=\"confirmation\">\n          <h3>RSVP Submitted!</h3>\n\n          <p>Name: {submittedData.name}</p>\n          <p>Email: {submittedData.email}</p>\n          <p>\n            Number of attendees: {submittedData.attendees}\n          </p>\n          <p>\n            Dietary preferences: {submittedData.dietary || 'None'}\n          </p>\n          <p>\n            Bringing additional guests:{' '}\n            {submittedData.additionalGuests ? 'Yes' : 'No'}\n          </p>\n        </div>\n      )}\n    </div>\n  );\n}\n"
        }
      ]
    },
    {
      "title": "Build An Employee Profile Validator",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 202,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "email = 'alice.johnson@company.com'\nprint(f'Email: {email}')\n\nat_position = email.find('@')\nprint(f'Position of @: {at_position}')\n\nusername = email[:at_position]\nprint(f'Username: {username}')\n",
      "path": "Python/build an-employee-profile-validator.py",
      "files": [
        {
          "name": "build an-employee-profile-validator.py",
          "language": "python",
          "code": "email = 'alice.johnson@company.com'\nprint(f'Email: {email}')\n\nat_position = email.find('@')\nprint(f'Position of @: {at_position}')\n\nusername = email[:at_position]\nprint(f'Username: {username}')\n"
        }
      ]
    },
    {
      "title": "Build A Bill Splitter",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 512,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "running_total = 0\n\nnum_of_friends = 4\n\nappetizers = 37.89\nmain_courses = 57.34\ndesserts = 39.39\ndrinks = 64.21\n\nrunning_total += appetizers + main_courses + desserts + drinks\nprint('Total bill so far:', running_total)\n\ntip = running_total * 0.25\nprint('Tip amount:', tip)\n\nrunning_total += tip\nprint('Total with tip:', running_total)\n\nfinal_bill = running_total / num_of_friends\nprint('Bill per person:', final_bill)\n\neach_pays = round(final_bill, 2)\nprint('Each person pays:', each_pays)\n",
      "path": "Python/build-a-bill-splitter.py",
      "files": [
        {
          "name": "build-a-bill-splitter.py",
          "language": "python",
          "code": "running_total = 0\n\nnum_of_friends = 4\n\nappetizers = 37.89\nmain_courses = 57.34\ndesserts = 39.39\ndrinks = 64.21\n\nrunning_total += appetizers + main_courses + desserts + drinks\nprint('Total bill so far:', running_total)\n\ntip = running_total * 0.25\nprint('Tip amount:', tip)\n\nrunning_total += tip\nprint('Total with tip:', running_total)\n\nfinal_bill = running_total / num_of_friends\nprint('Bill per person:', final_bill)\n\neach_pays = round(final_bill, 2)\nprint('Each person pays:', each_pays)\n"
        }
      ]
    },
    {
      "title": "Build A Card Printer",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 1132,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "print(\"Hi, welcome to the report card printer!\")\nprint(\"This program will help you print your report card...\")\nprint(\"My name is Bimo, and I will be your assistant today!\")\n\nname = input(\"Enter your name: \")\nprint(\"Oh, hi \" + name + \"!\")\nprint(\"Nice to meet you, \" + name + \"! Let's get started with your report card...\")\n\ninput_age = input(\"Enter your age: \")\nif input_age.isdigit() and 13 <= int(input_age) <= 100:\n    age_confirm = True\n    print(\"Ur age is confirmed \" + name + \" is \" + input_age + \" years old!\")\nelse:\n    print(\"Invalid age entered!\")\n\nscore = input(\"Enter your score: \")\nif score.replace(\".\", \"\", 1).isdigit() and 0 <= float(score) <= 100:\n    score_confirm = True\n    print(\"Your score is confirmed! \" + name + \" scored \" + score + \"!\")\nelse:\n    print(\"Invalid score entered!\")\n\nexit_input = input(\"Do you want to exit the program? (yes/no): \")\nif exit_input.lower() == \"yes\":\n    print(\"Exiting the program, goodbye!\")\nelse:\n    reset_input = input(\"Do you want to reset the program? (yes/no): \")\n    if reset_input.lower() == \"yes\":\n        print(\"Resetting the program...\")\n",
      "path": "Python/build-a-card-printer.py",
      "files": [
        {
          "name": "build-a-card-printer.py",
          "language": "python",
          "code": "print(\"Hi, welcome to the report card printer!\")\nprint(\"This program will help you print your report card...\")\nprint(\"My name is Bimo, and I will be your assistant today!\")\n\nname = input(\"Enter your name: \")\nprint(\"Oh, hi \" + name + \"!\")\nprint(\"Nice to meet you, \" + name + \"! Let's get started with your report card...\")\n\ninput_age = input(\"Enter your age: \")\nif input_age.isdigit() and 13 <= int(input_age) <= 100:\n    age_confirm = True\n    print(\"Ur age is confirmed \" + name + \" is \" + input_age + \" years old!\")\nelse:\n    print(\"Invalid age entered!\")\n\nscore = input(\"Enter your score: \")\nif score.replace(\".\", \"\", 1).isdigit() and 0 <= float(score) <= 100:\n    score_confirm = True\n    print(\"Your score is confirmed! \" + name + \" scored \" + score + \"!\")\nelse:\n    print(\"Invalid score entered!\")\n\nexit_input = input(\"Do you want to exit the program? (yes/no): \")\nif exit_input.lower() == \"yes\":\n    print(\"Exiting the program, goodbye!\")\nelse:\n    reset_input = input(\"Do you want to reset the program? (yes/no): \")\n    if reset_input.lower() == \"yes\":\n        print(\"Resetting the program...\")\n"
        }
      ]
    },
    {
      "title": "Build A Employee Profile Validator",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 1764,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "email = \"alice.johnson@company.com\"\nprint(f\"Email: {email}\")\n\nat_position = email.find(\"@\")\nprint(f\"Position of @: {at_position}\")\n\nusername = email[:at_position]\nprint(f\"Username: {username}\")\n\nhas_at = \"@\" in email\nprint(f\"Has @ symbol: {has_at}\")\n\nhas_com = \".com\" in email\nprint(f\"Has .com: {has_com}\")\n\nmessy_name = \"  sARaH dAVis  \"\nprint(f\"Original name: '{messy_name}'\")\n\nclean_name = messy_name.strip().title()\nprint(f\"Cleaned name: '{clean_name}'\")\n\nmessy_email = \"  SARAH.DAVIS@COMPANY.COM  \"\nclean_email = messy_email.strip().lower()\nprint(f\"Original email: '{messy_email}'\")\nprint(f\"Cleaned email: '{clean_email}'\")\n\nname_badge = clean_name.upper()\nprint(f\"Name badge: {name_badge}\")\n\nat_pos = clean_email.find(\"@\")\nemail_user = clean_email[:at_pos]\n\nprint(f\"Email: {clean_email}\")\nprint(f\"Username: {email_user}\")\n\ndisplay_name = email_user.replace(\".\", \" \").title()\nprint(f\"Display name: {display_name}\")\n\nphone = \"123-456-7890\"\nphone_clean = phone.replace(\"-\", \"\")\nprint(f\"Phone with dashes: {phone}\")\nprint(f\"Phone without dashes: {phone_clean}\")\n\nfull_address = \"123 Main Street, Springfield, IL\"\naddress_parts = full_address.split(\", \")\nprint(f\"Address parts: {address_parts}\")\n\nrejoined = \" | \".join(address_parts)\nprint(f\"Rejoined: {rejoined}\")\n\nemployee_code = \"EMP-2024-SD\"\nstarts_with_emp = employee_code.startswith(\"EMP\")\nends_with_com = clean_email.endswith(\".com\")\n\nprint(f\"Code: {employee_code}\")\nprint(f\"Starts with EMP: {starts_with_emp}\")\nprint(f\"Clean email: {clean_email}\")\nprint(f\"Ends with .com: {ends_with_com}\")\n\ndot_count = clean_email.count(\".\")\ndash_count = employee_code.count(\"-\")\n\nprint(f\"Dots in email: {dot_count}\")\nprint(f\"Dashes in code: {dash_count}\")\n",
      "path": "Python/build-a-employee-profile-validator.py",
      "files": [
        {
          "name": "build-a-employee-profile-validator.py",
          "language": "python",
          "code": "email = \"alice.johnson@company.com\"\nprint(f\"Email: {email}\")\n\nat_position = email.find(\"@\")\nprint(f\"Position of @: {at_position}\")\n\nusername = email[:at_position]\nprint(f\"Username: {username}\")\n\nhas_at = \"@\" in email\nprint(f\"Has @ symbol: {has_at}\")\n\nhas_com = \".com\" in email\nprint(f\"Has .com: {has_com}\")\n\nmessy_name = \"  sARaH dAVis  \"\nprint(f\"Original name: '{messy_name}'\")\n\nclean_name = messy_name.strip().title()\nprint(f\"Cleaned name: '{clean_name}'\")\n\nmessy_email = \"  SARAH.DAVIS@COMPANY.COM  \"\nclean_email = messy_email.strip().lower()\nprint(f\"Original email: '{messy_email}'\")\nprint(f\"Cleaned email: '{clean_email}'\")\n\nname_badge = clean_name.upper()\nprint(f\"Name badge: {name_badge}\")\n\nat_pos = clean_email.find(\"@\")\nemail_user = clean_email[:at_pos]\n\nprint(f\"Email: {clean_email}\")\nprint(f\"Username: {email_user}\")\n\ndisplay_name = email_user.replace(\".\", \" \").title()\nprint(f\"Display name: {display_name}\")\n\nphone = \"123-456-7890\"\nphone_clean = phone.replace(\"-\", \"\")\nprint(f\"Phone with dashes: {phone}\")\nprint(f\"Phone without dashes: {phone_clean}\")\n\nfull_address = \"123 Main Street, Springfield, IL\"\naddress_parts = full_address.split(\", \")\nprint(f\"Address parts: {address_parts}\")\n\nrejoined = \" | \".join(address_parts)\nprint(f\"Rejoined: {rejoined}\")\n\nemployee_code = \"EMP-2024-SD\"\nstarts_with_emp = employee_code.startswith(\"EMP\")\nends_with_com = clean_email.endswith(\".com\")\n\nprint(f\"Code: {employee_code}\")\nprint(f\"Starts with EMP: {starts_with_emp}\")\nprint(f\"Clean email: {clean_email}\")\nprint(f\"Ends with .com: {ends_with_com}\")\n\ndot_count = clean_email.count(\".\")\ndash_count = employee_code.count(\"-\")\n\nprint(f\"Dots in email: {dot_count}\")\nprint(f\"Dashes in code: {dash_count}\")\n"
        }
      ]
    },
    {
      "title": "Build A Kitchen Tnventory Tracker",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 1094,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "available_eggs = 1\navailable_flour = 2\navailable_sugar = 3\n\ndef check_kitchen_stock():\n    total_items = available_eggs + available_flour + available_sugar\n    print(f'The kitchen has {total_items} total items:')\n    print(f'- {available_eggs} eggs')\n    print(f'- {available_flour} flour')\n    print(f'- {available_sugar} sugar')\n\ncheck_kitchen_stock()\n\ndef use_eggs(available_eggs, eggs_to_use):\n    if eggs_to_use > available_eggs:\n        print('The kitchen does not have enough eggs.')\n        return available_eggs\n\n    print(f'{eggs_to_use} egg(s) used out of {available_eggs} available.')\n    return available_eggs - eggs_to_use\n\nuse_eggs(available_eggs, 1)\nprint(available_eggs)\n\ndef make_fried_egg(available_eggs):\n    has_enough_eggs = available_eggs >= 1\n\n    if has_enough_eggs:\n        available_eggs = use_eggs(available_eggs, 1)\n        print('Made a fried egg. Yummy!')\n    else:\n        print('Could not make a fried egg. Not enough eggs!')\n\n    return available_eggs\n\navailable_eggs = make_fried_egg(available_eggs)\n\ncheck_kitchen_stock()",
      "path": "Python/build-a-kitchen-tnventory-tracker.py",
      "files": [
        {
          "name": "build-a-kitchen-tnventory-tracker.py",
          "language": "python",
          "code": "available_eggs = 1\navailable_flour = 2\navailable_sugar = 3\n\ndef check_kitchen_stock():\n    total_items = available_eggs + available_flour + available_sugar\n    print(f'The kitchen has {total_items} total items:')\n    print(f'- {available_eggs} eggs')\n    print(f'- {available_flour} flour')\n    print(f'- {available_sugar} sugar')\n\ncheck_kitchen_stock()\n\ndef use_eggs(available_eggs, eggs_to_use):\n    if eggs_to_use > available_eggs:\n        print('The kitchen does not have enough eggs.')\n        return available_eggs\n\n    print(f'{eggs_to_use} egg(s) used out of {available_eggs} available.')\n    return available_eggs - eggs_to_use\n\nuse_eggs(available_eggs, 1)\nprint(available_eggs)\n\ndef make_fried_egg(available_eggs):\n    has_enough_eggs = available_eggs >= 1\n\n    if has_enough_eggs:\n        available_eggs = use_eggs(available_eggs, 1)\n        print('Made a fried egg. Yummy!')\n    else:\n        print('Could not make a fried egg. Not enough eggs!')\n\n    return available_eggs\n\navailable_eggs = make_fried_egg(available_eggs)\n\ncheck_kitchen_stock()"
        }
      ]
    },
    {
      "title": "Build A Movie Ticket Booking Calculator",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 1283,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "base_price = 15\nage = 21\nseat_type = 'Gold'\nshow_time = 'Evening'\n\nif age > 17:\n    print('User is eligible to book a ticket')\n\nif age >= 21:\n    print('User is eligible for Evening shows')\nelse:\n    print('User is not eligible for Evening shows')\n\nis_member = False\nis_weekend = False\n\ndiscount = 0\nif is_member and age >= 21:\n    discount = 3\n    print('User qualifies for membership discount')\nelse:\n    print('User does not qualify for membership discount')\nprint('Discount:', discount)\n\nextra_charges = 0\nif show_time == 'Evening' or is_weekend:\n    extra_charges = 2\n    print('Extra charges will be applied')\nelse:\n    print('No extra charges will be applied')\nprint('Extra charges:', extra_charges)\n\nif age >= 21 or age >= 18 and (show_time != 'Evening' or is_member):\n    print('Ticket booking condition satisfied')\n\n    service_charges = 0\n    if seat_type == 'Premium':\n        service_charges = 5\n    elif seat_type == 'Gold':\n        service_charges = 3\n    else:\n        service_charges = 1\n    print('Service charges:', service_charges)\n\n    final_price = base_price + extra_charges + service_charges - discount\n    print('Final price of ticket:', final_price)\nelse:\n    print('Ticket booking failed due to restrictions')",
      "path": "Python/build-a-movie-ticket-booking-calculator.py",
      "files": [
        {
          "name": "build-a-movie-ticket-booking-calculator.py",
          "language": "python",
          "code": "base_price = 15\nage = 21\nseat_type = 'Gold'\nshow_time = 'Evening'\n\nif age > 17:\n    print('User is eligible to book a ticket')\n\nif age >= 21:\n    print('User is eligible for Evening shows')\nelse:\n    print('User is not eligible for Evening shows')\n\nis_member = False\nis_weekend = False\n\ndiscount = 0\nif is_member and age >= 21:\n    discount = 3\n    print('User qualifies for membership discount')\nelse:\n    print('User does not qualify for membership discount')\nprint('Discount:', discount)\n\nextra_charges = 0\nif show_time == 'Evening' or is_weekend:\n    extra_charges = 2\n    print('Extra charges will be applied')\nelse:\n    print('No extra charges will be applied')\nprint('Extra charges:', extra_charges)\n\nif age >= 21 or age >= 18 and (show_time != 'Evening' or is_member):\n    print('Ticket booking condition satisfied')\n\n    service_charges = 0\n    if seat_type == 'Premium':\n        service_charges = 5\n    elif seat_type == 'Gold':\n        service_charges = 3\n    else:\n        service_charges = 1\n    print('Service charges:', service_charges)\n\n    final_price = base_price + extra_charges + service_charges - discount\n    print('Final price of ticket:', final_price)\nelse:\n    print('Ticket booking failed due to restrictions')"
        }
      ]
    },
    {
      "title": "Build A Report Card Printer",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 210,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "name = \"Alice\"\nprint(name, type(name))\n\nis_student = True\nprint(is_student, type(is_student))\n\nage = 20\nprint(age, type(age))\n\nscore = 80.5\nprint(isinstance(score, float))\nprint(score, type(score))\n",
      "path": "Python/build-a-report-card-printer.py",
      "files": [
        {
          "name": "build-a-report-card-printer.py",
          "language": "python",
          "code": "name = \"Alice\"\nprint(name, type(name))\n\nis_student = True\nprint(is_student, type(is_student))\n\nage = 20\nprint(age, type(age))\n\nscore = 80.5\nprint(isinstance(score, float))\nprint(score, type(score))\n"
        }
      ]
    },
    {
      "title": "Build A Travel Weather Planner",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 302,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "distance_mi = 5\nis_raining = False\nhas_bike = True\nhas_car = False\nhas_ride_share_app = False\n\nif not distance_mi:\n    print(False)\nelif distance_mi <= 1:\n    print(not is_raining)\nelif distance_mi <= 6:\n    print(has_bike and not is_raining)\nelse:\n    print(has_car or has_ride_share_app)",
      "path": "Python/build-a-travel-weather-planner.py",
      "files": [
        {
          "name": "build-a-travel-weather-planner.py",
          "language": "python",
          "code": "distance_mi = 5\nis_raining = False\nhas_bike = True\nhas_car = False\nhas_ride_share_app = False\n\nif not distance_mi:\n    print(False)\nelif distance_mi <= 1:\n    print(not is_raining)\nelif distance_mi <= 6:\n    print(has_bike and not is_raining)\nelse:\n    print(has_car or has_ride_share_app)"
        }
      ]
    },
    {
      "title": "Build An Apply Discount Function",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 508,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "def apply_discount(price, discount):\n    if not isinstance(price, (int, float)) or isinstance(price, bool):\n        return \"The price should be a number\"\n\n    if not isinstance(discount, (int, float)) or isinstance(discount, bool):\n        return \"The discount should be a number\"\n\n    if price <= 0:\n        return \"The price should be greater than 0\"\n\n    if discount < 0 or discount > 100:\n        return \"The discount should be between 0 and 100\"\n\n    return price - (price * discount / 100)",
      "path": "Python/build-an-apply-discount-function.py",
      "files": [
        {
          "name": "build-an-apply-discount-function.py",
          "language": "python",
          "code": "def apply_discount(price, discount):\n    if not isinstance(price, (int, float)) or isinstance(price, bool):\n        return \"The price should be a number\"\n\n    if not isinstance(discount, (int, float)) or isinstance(discount, bool):\n        return \"The discount should be a number\"\n\n    if price <= 0:\n        return \"The price should be greater than 0\"\n\n    if discount < 0 or discount > 100:\n        return \"The discount should be between 0 and 100\"\n\n    return price - (price * discount / 100)"
        }
      ]
    },
    {
      "title": "Build An Employee Profile Generator",
      "track": "Python",
      "subcategory": "",
      "stack": "Python",
      "language": "python",
      "size": 777,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "first_name = \"John\"\nlast_name = \"Doe\"\nfull_name = first_name + \" \" + last_name\naddress = \"123 Main Street\"\naddress += \", Apartment 4B\"\nemployee_age = 28\nemployee_info = full_name + \" is \" + str(employee_age) + \" years old\"\nprint(employee_info)\nexperience_years = 5\nexperience_info = \"Experience: \" + str(experience_years) + \" years\"\nprint(experience_info)\nposition = \"Data Analyst\"\nsalary = 75000\nemployee_card = f\"Employee: {full_name} | Age: {employee_age} | Position: {position} | Salary: ${salary}\"\nprint(employee_card)\nemployee_code = \"DEV-2026-JD-001\"\ndepartment = employee_code[0:3]\nprint(department)\nyear_code = employee_code[4:8]\nprint(year_code)\ninitials = employee_code[9:11]\nprint(initials)\nlast_three = employee_code[-3:]\nprint(last_three)\n",
      "path": "Python/build-an-employee-profile-generator.py",
      "files": [
        {
          "name": "build-an-employee-profile-generator.py",
          "language": "python",
          "code": "first_name = \"John\"\nlast_name = \"Doe\"\nfull_name = first_name + \" \" + last_name\naddress = \"123 Main Street\"\naddress += \", Apartment 4B\"\nemployee_age = 28\nemployee_info = full_name + \" is \" + str(employee_age) + \" years old\"\nprint(employee_info)\nexperience_years = 5\nexperience_info = \"Experience: \" + str(experience_years) + \" years\"\nprint(experience_info)\nposition = \"Data Analyst\"\nsalary = 75000\nemployee_card = f\"Employee: {full_name} | Age: {employee_age} | Position: {position} | Salary: ${salary}\"\nprint(employee_card)\nemployee_code = \"DEV-2026-JD-001\"\ndepartment = employee_code[0:3]\nprint(department)\nyear_code = employee_code[4:8]\nprint(year_code)\ninitials = employee_code[9:11]\nprint(initials)\nlast_three = employee_code[-3:]\nprint(last_three)\n"
        }
      ]
    },
    {
      "title": "Basic Data Types",
      "track": "Ruby",
      "subcategory": "",
      "stack": "Ruby",
      "language": "ruby",
      "size": 2218,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "# Numbers\n# Addition\n1 + 1 #=> 2\n\n# Subtraction\n2 - 1 #=> 1\n\n# Multiplication\n2 * 2 #=> 4\n\n# Division\n10 / 5 #=> 2\n\n# Exponent\n2 ** 2 #=> 4\n3 ** 4 #=> 81\n\n# Modulus (find the remainder of division)\n8 % 2 #=> 0  (8 / 2 = 4; no remainder)\n10 % 4 #=> 2  (10 / 4 = 2 with a remainder of 2)\n\n# Floating point numbers\n17 / 5 #=> 3, not 3.4\n17 / 5.0 #=> 3.4\n\n# Converting number types\n# To convert an integer to a float:\n13.to_f #=> 13.0\n\n# To convert a float to an integer:\n13.0.to_i #=> 13\n13.9.to_i #=> 13\n\n# even?\n6.even? #=> true\n7.even? #=> false\n\n#o dd?\n6.odd? #=> false\n7.odd? #=> true\n\n# Concatenation\n# With the plus operator:\n\"Welcome \" + \"to \" + \"Odin!\" #=> \"Welcome to Odin!\"\n\n# With the shovel operator:\n\"Welcome \" << \"to \" << \"Odin!\" #=> \"Welcome to Odin!\"\n\n# With the concat method:\n\"Welcome \".concat(\"to \").concat(\"Odin!\") #=> \"Welcome to Odin!\"\n\n#Substrings\n\"hello\"[0] #=> \"h\"\n\n\"hello\"[0..1] #=> \"he\"\n\n\"hello\"[0, 4] #=> \"hell\"\n\n\"hello\"[-1] #=> \"o\"\n\n\n# Exercise\nirb(main):001:0> puts \"Hello \\n\\nHello\"\nHello\n\nHello\n=> nil\n\n\n# Interpolation\nname = \"Odin\"\n\nputs \"Hello, #{name}\" #=> \"Hello, Odin\"\nputs 'Hello, #{name}' #=> \"Hello, #{name}\"\n\n# capitalize\n\"hello\".capitalize #=> \"Hello\"\n\n# include?\n\"hello\".include?(\"lo\") #=> true\n\"hello\".include?(\"z\") #=> false\n\n# upcase\n\"hello\".upcase #=> \"HELLO\"\n\n# downcase\n\"Hello\".downcase #=> \"hello\"\n\n# empty?\n\"hello\".empty? #=> false\n\"\".empty? #=> true\n\n# length\n\"hello\".length #=> 5\n\n# reverse\n\"hello\".reverse #=> \"olleh\"\n\n# split\n\"hello world\".split #=> [\"hello\", \"world\"]\n\"hello\".split(\"\") #=> [\"h\", \"e\", \"l\", \"l\", \"o\"]\n\n# strip\n\" hello, world   \".strip #=> \"hello, world\"\n\n# Exercise\n\"he77o\".sub(\"7\", \"l\") #=> \"hel7o\"\n\n\"he77o\".gsub(\"7\", \"l\") #=> \"hello\"\n\n\"hello\".insert(-1, \" dude\") #=> \"hello dude\"\n\n\"hello world\".delete(\"l\") #=> \"heo word\"\n\n\"!\".prepend(\"hello, \", \"world\") #=> \"hello, world!\"\n\n5.to_s #=> \"5\"\n\nnil.to_s #=> \"\"\n\n:symbol.to_s #=> \"symbol\"\n:my_symbol #Create a symbol\n\n# Symbols vs. strings\n\"string\" == \"string\" #=> true\n\n\"string\".object_id == \"string\".object_id #=> false\n\n:symbol.object_id == :symbol.object_id #=> true\n",
      "path": "Ruby/basic-data-types.rb",
      "files": [
        {
          "name": "basic-data-types.rb",
          "language": "ruby",
          "code": "# Numbers\n# Addition\n1 + 1 #=> 2\n\n# Subtraction\n2 - 1 #=> 1\n\n# Multiplication\n2 * 2 #=> 4\n\n# Division\n10 / 5 #=> 2\n\n# Exponent\n2 ** 2 #=> 4\n3 ** 4 #=> 81\n\n# Modulus (find the remainder of division)\n8 % 2 #=> 0  (8 / 2 = 4; no remainder)\n10 % 4 #=> 2  (10 / 4 = 2 with a remainder of 2)\n\n# Floating point numbers\n17 / 5 #=> 3, not 3.4\n17 / 5.0 #=> 3.4\n\n# Converting number types\n# To convert an integer to a float:\n13.to_f #=> 13.0\n\n# To convert a float to an integer:\n13.0.to_i #=> 13\n13.9.to_i #=> 13\n\n# even?\n6.even? #=> true\n7.even? #=> false\n\n#o dd?\n6.odd? #=> false\n7.odd? #=> true\n\n# Concatenation\n# With the plus operator:\n\"Welcome \" + \"to \" + \"Odin!\" #=> \"Welcome to Odin!\"\n\n# With the shovel operator:\n\"Welcome \" << \"to \" << \"Odin!\" #=> \"Welcome to Odin!\"\n\n# With the concat method:\n\"Welcome \".concat(\"to \").concat(\"Odin!\") #=> \"Welcome to Odin!\"\n\n#Substrings\n\"hello\"[0] #=> \"h\"\n\n\"hello\"[0..1] #=> \"he\"\n\n\"hello\"[0, 4] #=> \"hell\"\n\n\"hello\"[-1] #=> \"o\"\n\n\n# Exercise\nirb(main):001:0> puts \"Hello \\n\\nHello\"\nHello\n\nHello\n=> nil\n\n\n# Interpolation\nname = \"Odin\"\n\nputs \"Hello, #{name}\" #=> \"Hello, Odin\"\nputs 'Hello, #{name}' #=> \"Hello, #{name}\"\n\n# capitalize\n\"hello\".capitalize #=> \"Hello\"\n\n# include?\n\"hello\".include?(\"lo\") #=> true\n\"hello\".include?(\"z\") #=> false\n\n# upcase\n\"hello\".upcase #=> \"HELLO\"\n\n# downcase\n\"Hello\".downcase #=> \"hello\"\n\n# empty?\n\"hello\".empty? #=> false\n\"\".empty? #=> true\n\n# length\n\"hello\".length #=> 5\n\n# reverse\n\"hello\".reverse #=> \"olleh\"\n\n# split\n\"hello world\".split #=> [\"hello\", \"world\"]\n\"hello\".split(\"\") #=> [\"h\", \"e\", \"l\", \"l\", \"o\"]\n\n# strip\n\" hello, world   \".strip #=> \"hello, world\"\n\n# Exercise\n\"he77o\".sub(\"7\", \"l\") #=> \"hel7o\"\n\n\"he77o\".gsub(\"7\", \"l\") #=> \"hello\"\n\n\"hello\".insert(-1, \" dude\") #=> \"hello dude\"\n\n\"hello world\".delete(\"l\") #=> \"heo word\"\n\n\"!\".prepend(\"hello, \", \"world\") #=> \"hello, world!\"\n\n5.to_s #=> \"5\"\n\nnil.to_s #=> \"\"\n\n:symbol.to_s #=> \"symbol\"\n:my_symbol #Create a symbol\n\n# Symbols vs. strings\n\"string\" == \"string\" #=> true\n\n\"string\".object_id == \"string\".object_id #=> false\n\n:symbol.object_id == :symbol.object_id #=> true\n"
        }
      ]
    },
    {
      "title": "Conditional Logic",
      "track": "Ruby",
      "subcategory": "",
      "stack": "Ruby",
      "language": "ruby",
      "size": 2468,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "if statement_to_be_evaluated == true\n  # do something awesome...\nend\n\nif 1 < 2\n  puts \"Hot diggity, 1 is less than 2!\"\nend\n#=> Hot diggity, 1 is less than 2!\nputs \"Hot diggity damn, 1 is less than 2\" if 1 < 2\n\nif attack_by_land == true\n  puts \"release the goat\"\nelse\n  puts \"release the shark\"\nend\n\nif attack_by_land == true\n  puts \"release the goat\"\nelsif attack_by_sea == true\n  puts \"release the shark\"\nelse\n  puts \"release Kevin the flying octopus \"\nend\n\n# boolean logic\n\n7 == 7 #=> true\n10 == 6 #=> false\n5 != 7 #=> true\n5 != 5 #=> false\n7 > 5 #=> true\n5 > 7 #=> false\n5 < 7 #=> true\n7 < 5 #=> false\n7 >= 7 #=> true\n7 >= 5 #=> true\n5 <= 5 #=> true\n5 <= 7 #=> true\n5.eql?(5.0) #=> false; although they are the same value, one is an integer and the other is a float\n5.eql?(5)   #=> true\nq = 5\ni = 5\nq.equal?(i) #=> true\nk = \"hello\"\nl = \"hello\"\nk.equal?(l) #=> false\n5 <=> 10    #=> -1\n10 <=> 10   #=> 0\n10 <=> 5    #=> 1\n\nif 1 < 2 && 5 < 6\n  puts \"Party at Kevin's!\"\nend\n\n# This can also be written as\nif 1 < 2 and 5 < 6\n  puts \"Party at Kevin's!\"\nend\n\nif 10 < 2 || 5 < 6 #=> although the left expression is false, there is a party at Kevin's because the right expression returns true\n  puts \"Party at Kevin's!\"\nend\n\n# This can also be written as\nif 10 < 2 or 5 < 6\n  puts \"Party at Kevin's!\"\nend\n\nif !false     #=> true\n\nif !(10 < 5)  #=> true\n\ngrade = 'F'\n\ndid_i_pass = case grade #=> create a variable `did_i_pass` and assign the result of a call to case with the variable grade passed in\n  when 'A' then \"Hell yeah!\"\n  when 'D' then \"Don't tell your mother.\"\n  else \"'YOU SHALL NOT PASS!' -Gandalf\"\nend\n\ngrade = 'F'\n\ncase grade\nwhen 'A'\n  puts \"You're a genius\"\n  future_bank_account_balance = 5_000_000\nwhen 'D'\n  puts \"Better luck next time\"\n  can_i_retire_soon = false\nelse\n  puts \"'YOU SHALL NOT PASS!' -Gandalf\"\n  fml = true\nend\n\nage = 19\nunless age < 18\n  puts \"Get a job.\"\nend\nage = 19\nputs \"Welcome to a life of debt.\" unless age < 18\n\nunless age < 18\n  puts \"Down with that sort of thing.\"\nelse\n  puts \"Careful now!\"\nend\nage = 19\nresponse = age < 18 ? \"You still have your entire life ahead of you.\" : \"You're all grown up.\"\nputs response #=> \"You're all grown up.\"\nage = 19\nif age < 18\n  response = \"You still have your entire life ahead of you.\"\nelse\n  response = \"You're all grown up.\"\nend\n\nputs response #=> \"You're all grown up.\"\n",
      "path": "Ruby/conditional-logic.rb",
      "files": [
        {
          "name": "conditional-logic.rb",
          "language": "ruby",
          "code": "if statement_to_be_evaluated == true\n  # do something awesome...\nend\n\nif 1 < 2\n  puts \"Hot diggity, 1 is less than 2!\"\nend\n#=> Hot diggity, 1 is less than 2!\nputs \"Hot diggity damn, 1 is less than 2\" if 1 < 2\n\nif attack_by_land == true\n  puts \"release the goat\"\nelse\n  puts \"release the shark\"\nend\n\nif attack_by_land == true\n  puts \"release the goat\"\nelsif attack_by_sea == true\n  puts \"release the shark\"\nelse\n  puts \"release Kevin the flying octopus \"\nend\n\n# boolean logic\n\n7 == 7 #=> true\n10 == 6 #=> false\n5 != 7 #=> true\n5 != 5 #=> false\n7 > 5 #=> true\n5 > 7 #=> false\n5 < 7 #=> true\n7 < 5 #=> false\n7 >= 7 #=> true\n7 >= 5 #=> true\n5 <= 5 #=> true\n5 <= 7 #=> true\n5.eql?(5.0) #=> false; although they are the same value, one is an integer and the other is a float\n5.eql?(5)   #=> true\nq = 5\ni = 5\nq.equal?(i) #=> true\nk = \"hello\"\nl = \"hello\"\nk.equal?(l) #=> false\n5 <=> 10    #=> -1\n10 <=> 10   #=> 0\n10 <=> 5    #=> 1\n\nif 1 < 2 && 5 < 6\n  puts \"Party at Kevin's!\"\nend\n\n# This can also be written as\nif 1 < 2 and 5 < 6\n  puts \"Party at Kevin's!\"\nend\n\nif 10 < 2 || 5 < 6 #=> although the left expression is false, there is a party at Kevin's because the right expression returns true\n  puts \"Party at Kevin's!\"\nend\n\n# This can also be written as\nif 10 < 2 or 5 < 6\n  puts \"Party at Kevin's!\"\nend\n\nif !false     #=> true\n\nif !(10 < 5)  #=> true\n\ngrade = 'F'\n\ndid_i_pass = case grade #=> create a variable `did_i_pass` and assign the result of a call to case with the variable grade passed in\n  when 'A' then \"Hell yeah!\"\n  when 'D' then \"Don't tell your mother.\"\n  else \"'YOU SHALL NOT PASS!' -Gandalf\"\nend\n\ngrade = 'F'\n\ncase grade\nwhen 'A'\n  puts \"You're a genius\"\n  future_bank_account_balance = 5_000_000\nwhen 'D'\n  puts \"Better luck next time\"\n  can_i_retire_soon = false\nelse\n  puts \"'YOU SHALL NOT PASS!' -Gandalf\"\n  fml = true\nend\n\nage = 19\nunless age < 18\n  puts \"Get a job.\"\nend\nage = 19\nputs \"Welcome to a life of debt.\" unless age < 18\n\nunless age < 18\n  puts \"Down with that sort of thing.\"\nelse\n  puts \"Careful now!\"\nend\nage = 19\nresponse = age < 18 ? \"You still have your entire life ahead of you.\" : \"You're all grown up.\"\nputs response #=> \"You're all grown up.\"\nage = 19\nif age < 18\n  response = \"You still have your entire life ahead of you.\"\nelse\n  response = \"You're all grown up.\"\nend\n\nputs response #=> \"You're all grown up.\"\n"
        }
      ]
    },
    {
      "title": "Input Output",
      "track": "Ruby",
      "subcategory": "",
      "stack": "Ruby",
      "language": "ruby",
      "size": 732,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "# Outputting text to the console\n\nirb(main):001:0> print \"Learning to code is FUN!\"\nLearning to code is FUN!=> nil\n\nirb(main):002:0> print \"1234\"\n1234=> nil\n\nirb(main):001:0> puts \"Learning to code is cool!!\"\nLearning to code is cool!!\n=> nil\n\nirb(main):002:0> puts \"Hey, I want 2 key lime pies.\"\nHey, I want 2 key lime pies.\n=> nil\n\nirb(main):003:0> x = \"My name is ALEX! :)\"\n=> \"My name is ALEX! :)\"\n\nirb(main):004:0> puts x\nMy name is ALEX! :)\n=> nil\n\n# Inputing text to the console\n\nirb(main):001:0> gets\nThe Odin Project\n=> \"The Odin Project\\n\"\n\nirb(main):001:0> new_string = gets.chomp\nThis is a sentence.\n=> \"This is a sentence.\"\n\nirb(main):002:0> puts new_string\nThis is a sentence.\n=> nil",
      "path": "Ruby/input-output.rb",
      "files": [
        {
          "name": "input-output.rb",
          "language": "ruby",
          "code": "# Outputting text to the console\n\nirb(main):001:0> print \"Learning to code is FUN!\"\nLearning to code is FUN!=> nil\n\nirb(main):002:0> print \"1234\"\n1234=> nil\n\nirb(main):001:0> puts \"Learning to code is cool!!\"\nLearning to code is cool!!\n=> nil\n\nirb(main):002:0> puts \"Hey, I want 2 key lime pies.\"\nHey, I want 2 key lime pies.\n=> nil\n\nirb(main):003:0> x = \"My name is ALEX! :)\"\n=> \"My name is ALEX! :)\"\n\nirb(main):004:0> puts x\nMy name is ALEX! :)\n=> nil\n\n# Inputing text to the console\n\nirb(main):001:0> gets\nThe Odin Project\n=> \"The Odin Project\\n\"\n\nirb(main):001:0> new_string = gets.chomp\nThis is a sentence.\n=> \"This is a sentence.\"\n\nirb(main):002:0> puts new_string\nThis is a sentence.\n=> nil"
        }
      ]
    },
    {
      "title": "Variable",
      "track": "Ruby",
      "subcategory": "",
      "stack": "Ruby",
      "language": "ruby",
      "size": 473,
      "modified": "2026-11-16T11:19:51-03:00",
      "code": "# Variable\nage_robert = 25\nage_arnaldio = 30 + 5\nresult_total_age = age_robert + age_arnaldio\n\nputs(result_total_age) #=> 60 \n\n\"More 10 is...\" + additional += 10 #=> \"More 10 is 70\"\n\"Removed 2 is...\" + removed -= 2 #=> \"Removed 2 is 68\"\n\"Mutiplied by 2 is...\" + multiplied *= 2 #=> \"Multiplied by 2 is 136\"\n\"Divided by 2 is...\" + divided /= 2 #=> \"Divided by 2 is 68\"\n# If and else statement\nif divided == 68\n    return true\nelse\n    return false\nend\n# End",
      "path": "Ruby/variable.rb",
      "files": [
        {
          "name": "variable.rb",
          "language": "ruby",
          "code": "# Variable\nage_robert = 25\nage_arnaldio = 30 + 5\nresult_total_age = age_robert + age_arnaldio\n\nputs(result_total_age) #=> 60 \n\n\"More 10 is...\" + additional += 10 #=> \"More 10 is 70\"\n\"Removed 2 is...\" + removed -= 2 #=> \"Removed 2 is 68\"\n\"Mutiplied by 2 is...\" + multiplied *= 2 #=> \"Multiplied by 2 is 136\"\n\"Divided by 2 is...\" + divided /= 2 #=> \"Divided by 2 is 68\"\n# If and else statement\nif divided == 68\n    return true\nelse\n    return false\nend\n# End"
        }
      ]
    }
  ]
};
