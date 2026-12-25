const topics = [
  "Giới thiệu bản thân",
  "Thói quen mỗi ngày",
  "Trường học",
  "Môi trường",
];
const seed =
  `👋|name|tên|neɪm|noun|what people call you|My name is Mai.|Tên tôi là Mai.|full name|title (tên gọi)|—|named
🏡|home|nhà|həʊm|noun|the place where you live|My home is in Hanoi.|Nhà tôi ở Hà Nội.|at home|residence|—|homeless
🙂|happy|vui vẻ|ˈhæpi|adjective|feeling pleased|I am happy.|Tôi vui.|feel happy|glad|sad|happiness
🧑‍🎓|student|học sinh|ˈstjuːdənt|noun|a person who studies|I am a student.|Tôi là học sinh.|a new student|learner|—|study
💬|am|là|æm|I + am|Dùng am sau I để giới thiệu bản thân.|I am Mai.|Tôi là Mai.|I am|—|—|be
📖|read|đọc|riːd|verb|to understand written words|I read books every day.|Tôi đọc sách mỗi ngày.|read books|—|—|reader
🚶|walk|đi bộ|wɔːk|verb|to move on foot|I walk to school.|Tôi đi bộ đến trường.|walk home|stroll|—|walking
🍳|breakfast|bữa sáng|ˈbrekfəst|noun|the first meal of the day|We have breakfast at home.|Chúng tôi ăn sáng ở nhà.|have breakfast|—|—|—
⏰|early|sớm|ˈɜːli|adverb|before the usual time|I get up early.|Tôi dậy sớm.|wake up early|—|late|earlier
📖|reads|đọc|riːdz|He/She + V-s|Ở hiện tại đơn, thêm s vào read khi chủ ngữ là she.|She reads every morning.|Cô ấy đọc mỗi sáng.|read|—|—|reading
🏫|school|trường học|skuːl|noun|a place for learning|My school is small.|Trường tôi nhỏ.|go to school|—|—|schooling
📝|learn|học|lɜːn|verb|to gain knowledge|We learn English.|Chúng tôi học tiếng Anh.|learn a language|study|—|learner
📗|book|sách|bʊk|noun|a set of written pages|This book is useful.|Cuốn sách này hữu ích.|read a book|volume|—|booklet
💡|useful|hữu ích|ˈjuːsfəl|adjective|helpful for a purpose|English is useful.|Tiếng Anh hữu ích.|useful advice|helpful|useless|use
📚|are|thì, là|ɑː|Plural + are|Dùng are với danh từ số nhiều ở hiện tại.|These books are useful.|Những cuốn sách này hữu ích.|books are|—|—|be
🌳|tree|cây|triː|noun|a tall plant with a trunk|We plant a tree.|Chúng tôi trồng một cây.|plant a tree|—|—|—
💧|water|nước|ˈwɔːtə|noun|the liquid we drink|We save water.|Chúng tôi tiết kiệm nước.|clean water|—|—|watery
🌍|protect|bảo vệ|prəˈtekt|verb|to keep safe|We protect nature.|Chúng tôi bảo vệ thiên nhiên.|protect the environment|defend|harm|protection
🏭|pollution|ô nhiễm|pəˈluːʃən|noun|harmful substances in the environment|Air pollution is dangerous.|Ô nhiễm không khí rất nguy hiểm.|air pollution|contamination|—|pollute
🌿|protect|bảo vệ|prəˈtekt|should + V|Sau should dùng động từ nguyên mẫu để đưa lời khuyên.|We should protect nature.|Chúng ta nên bảo vệ thiên nhiên.|should protect|defend|harm|protection`
    .split("\n")
    .map((s, i) => {
      let [
        image,
        word,
        meaning,
        ipa,
        type,
        definition,
        example,
        translation,
        phrase,
        synonym,
        antonym,
        family,
      ] = s.split("|");
      return {
        image,
        word,
        meaning,
        ipa,
        type,
        definition,
        example,
        translation,
        phrase,
        synonym,
        antonym,
        family,
        topic: topics[Math.floor(i / 5)],
        grammar: i % 5 === 4,
      };
    });
