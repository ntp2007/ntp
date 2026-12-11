'use strict';

window.WILD_ATLAS_DATA = {
  animals: [
    {
      id: 'bengal-tiger',
      name: 'Hổ Bengal',
      scientificName: 'Panthera tigris tigris',
      animalClass: 'mammal',
      classLabel: 'Thú có vú',
      habitat: 'forest',
      habitatLabel: 'Rừng nhiệt đới, rừng ngập mặn & đồng cỏ cao',
      status: 'EN',
      statusLabel: 'Nguy cấp (EN)',
      diet: 'Động vật ăn thịt (hươu, nai, lợn rừng, trâu rừng)',
      lifespan: '15 – 20 năm trong tự nhiên',
      maxLifespan: 20,
      size: 'Dài 2,7 – 3,1 m • Nặng 180 – 258 kg',
      region: 'Ấn Độ, Bangladesh, Nepal, Bhutan',
      image: './assets/images/tiger.jpg',
      alt: 'Ảnh chụp thực tế một cá thể Hổ Bengal đực trưởng thành trong tự nhiên',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Adult male Royal Bengal tiger.jpg)',
      summary: 'Loài mèo lớn săn mồi đơn độc sở hữu bộ lông vằn cam đen giúp ngụy trang hoàn hảo giữa ánh nắng xuyên tán rừng.',
      funFact: 'Mỗi cá thể hổ có hoa văn vằn trên lông và da hoàn toàn độc nhất, không cá thể nào giống hệt nhau.'
    },
    {
      id: 'blue-whale',
      name: 'Cá voi xanh',
      scientificName: 'Balaenoptera musculus',
      animalClass: 'marine',
      classLabel: 'Sinh vật biển',
      habitat: 'ocean',
      habitatLabel: 'Đại dương mở và vùng nước sâu',
      status: 'EN',
      statusLabel: 'Nguy cấp (EN)',
      diet: 'Lọc thức ăn (chủ yếu nhuyễn thể krill)',
      lifespan: '80 – 90 năm',
      maxLifespan: 90,
      size: 'Dài tới 30 m • Nặng 150 – 180 tấn',
      region: 'Các đại dương lớn trên toàn cầu (trừ Bắc Băng Dương)',
      image: './assets/images/blue-whale.jpg',
      alt: 'Ảnh chụp thực tế cá voi xanh bơi trên mặt biển Thái Bình Dương',
      photoCredit: 'Ảnh thực tế: NOAA / Wikimedia Commons (Bluewhale877.jpg)',
      summary: 'Động vật lớn nhất từng tồn tại trên Trái Đất, dùng tấm sừng hàm để lọc hàng tấn nhuyễn thể mỗi ngày.',
      funFact: 'Trái tim của cá voi xanh nặng tương đương một chiếc ô tô nhỏ và tiếng gọi có thể vang xa hơn 800 km.'
    },
    {
      id: 'golden-eagle',
      name: 'Đại bàng vàng',
      scientificName: 'Aquila chrysaetos',
      animalClass: 'bird',
      classLabel: 'Chim',
      habitat: 'polar',
      habitatLabel: 'Núi cao, vách đá và lãnh nguyên',
      status: 'LC',
      statusLabel: 'Ít quan tâm (LC)',
      diet: 'Động vật ăn thịt (thỏ rừng, sóc đất, gà rừng)',
      lifespan: '20 – 30 năm',
      maxLifespan: 30,
      size: 'Sải cánh 1,8 – 2,3 m • Tốc độ bổ nhào tới 240 km/h',
      region: 'Bắc Mỹ, châu Âu, Bắc Á và dãy Himalaya',
      image: './assets/images/eagle.jpg',
      alt: 'Ảnh chụp thực tế Đại bàng vàng ngoài tự nhiên tại Yukon, Canada',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Golden Eagle Yukon 1.jpg)',
      summary: 'Loài chim săn mồi uy mãnh với thị lực sắc bén gấp nhiều lần con người và bộ vuốt cực khỏe.',
      funFact: 'Đại bàng vàng thường xây nhiều tổ trên vách đá cao và tái sử dụng cùng một tổ qua nhiều thập kỷ.'
    },
    {
      id: 'green-sea-turtle',
      name: 'Rùa biển xanh',
      scientificName: 'Chelonia mydas',
      animalClass: 'reptile',
      classLabel: 'Bò sát',
      habitat: 'ocean',
      habitatLabel: 'Vùng biển nhiệt đới, thảm cỏ biển & rạn san hô',
      status: 'EN',
      statusLabel: 'Nguy cấp (EN)',
      diet: 'Chủ yếu ăn cỏ biển và tảo biển khi trưởng thành',
      lifespan: '60 – 80 năm',
      maxLifespan: 80,
      size: 'Mai dài 1 – 1,2 m • Nặng 110 – 190 kg',
      region: 'Các vùng biển nhiệt đới và cận nhiệt đới toàn cầu',
      image: './assets/images/sea-turtle.jpg',
      alt: 'Ảnh chụp dưới nước một con Rùa biển xanh đang bơi tại Moorea',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Green sea turtle Moorea.jpg)',
      summary: 'Loài bò sát biển di cư hàng nghìn kilômét đóng vai trò duy trì sức khỏe cho các thảm cỏ biển.',
      funFact: 'Rùa cái trưởng thành có thể định vị bằng từ trường Trái Đất để quay về đúng bãi biển nơi mình nở ra đẻ trứng.'
    },
    {
      id: 'snow-leopard',
      name: 'Báo tuyết',
      scientificName: 'Panthera uncia',
      animalClass: 'mammal',
      classLabel: 'Thú có vú',
      habitat: 'polar',
      habitatLabel: 'Núi đá tuyết phủ ở độ cao 3.000 – 5.500 m',
      status: 'VU',
      statusLabel: 'Sắp nguy cấp (VU)',
      diet: 'Động vật ăn thịt (cừu xanh Himalaya, dê núi)',
      lifespan: '10 – 15 năm trong tự nhiên',
      maxLifespan: 15,
      size: 'Dài thân 1 – 1,3 m • Đuôi dài gần 1 m',
      region: 'Các dãy núi Trung Á và Nam Á (Himalaya, Altai)',
      image: './assets/images/snow-leopard.jpg',
      alt: 'Ảnh chụp thực tế Báo tuyết với bộ lông xám đốm hoa thị',
      photoCredit: 'Ảnh thực tế: Mateusz Kupczak / Wikimedia Commons',
      summary: 'Được mệnh danh là "bóng ma vùng núi tuyết" nhờ bộ lông ngụy trang hoàn hảo và chiếc đuôi dày giữ thăng bằng.',
      funFact: 'Báo tuyết không thể gầm như hổ hay sư tử do cấu tạo dây thanh quản khác biệt; chúng giao tiếp bằng tiếng rừ.'
    },
    {
      id: 'african-savanna-elephant',
      name: 'Voi thảo nguyên châu Phi',
      scientificName: 'Loxodonta africana',
      animalClass: 'mammal',
      classLabel: 'Thú có vú',
      habitat: 'savanna',
      habitatLabel: 'Thảo nguyên Savanna và vùng cây bụi mở',
      status: 'EN',
      statusLabel: 'Nguy cấp (EN)',
      diet: 'Động vật ăn thực vật (cỏ, lá cây, vỏ cây, trái cây)',
      lifespan: '60 – 70 năm',
      maxLifespan: 70,
      size: 'Cao tới 3,9 m ở vai • Nặng 4 – 6 tấn',
      region: 'Khu vực cận Sahara, châu Phi (Kruger, Serengeti)',
      image: './assets/images/elephant.jpg',
      alt: 'Ảnh chụp thực tế Voi thảo nguyên châu Phi tại Vườn quốc gia Kruger',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Elephant Loxodonta Africana 05.jpg)',
      summary: 'Loài thú trên cạn lớn nhất hành tinh, sống theo đàn mẫu hệ gắn bó chặt chẽ và sở hữu trí nhớ đáng kinh ngạc.',
      funFact: 'Đôi tai rộng của voi châu Phi chứa mạng lưới mạch máu dày đặc giúp tản nhiệt hiệu quả dưới nắng nóng thảo nguyên.'
    },
    {
      id: 'giant-panda',
      name: 'Gấu trúc khổng lồ',
      scientificName: 'Ailuropoda melanoleuca',
      animalClass: 'mammal',
      classLabel: 'Thú có vú',
      habitat: 'forest',
      habitatLabel: 'Rừng trúc ôn đới trên núi cao nhiều sương mù',
      status: 'VU',
      statusLabel: 'Sắp nguy cấp (VU)',
      diet: '99% là lá, măng và thân cây trúc tươi',
      lifespan: '15 – 20 năm trong tự nhiên',
      maxLifespan: 20,
      size: 'Dài 1,2 – 1,8 m • Nặng 70 – 120 kg',
      region: 'Tỉnh Tứ Xuyên, Thiểm Tây và Cam Túc (Trung Quốc)',
      image: './assets/images/giant-panda.jpg',
      alt: 'Ảnh chụp thực tế Gấu trúc khổng lồ đang ngồi gặm trúc',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Grosser Panda.JPG)',
      summary: 'Biểu tượng bảo tồn thiên nhiên toàn cầu với bộ lông đen trắng đặc trưng và ngón tay cái giả giúp cầm thân trúc.',
      funFact: 'Gấu trúc dành 10 đến 14 giờ mỗi ngày để ăn tới 12 – 38 kg trúc tươi nhằm bù đắp lượng dinh dưỡng thấp trong thực vật.'
    },
    {
      id: 'emperor-penguin',
      name: 'Chim cánh cụt hoàng đế',
      scientificName: 'Aptenodytes forsteri',
      animalClass: 'bird',
      classLabel: 'Chim',
      habitat: 'polar',
      habitatLabel: 'Thềm băng Nam Cực và vùng biển lạnh giá',
      status: 'LC',
      statusLabel: 'Ít quan tâm (LC)',
      diet: 'Cá nhỏ, mực và nhuyễn thể Nam Cực',
      lifespan: '15 – 20 năm',
      maxLifespan: 20,
      size: 'Cao 1,1 – 1,2 m • Lặn sâu hơn 500 m',
      region: 'Lục địa Nam Cực',
      image: './assets/images/emperor-penguin.jpg',
      alt: 'Ảnh chụp thực tế Chim cánh cụt hoàng đế trên băng tuyết Nam Cực',
      photoCredit: 'Ảnh thực tế: Samuel Blanc / Wikimedia Commons',
      summary: 'Loài chim cánh cụt cao lớn nhất, sinh sản ngay giữa mùa đông khắc nghiệt nhất hành tinh tại Nam Cực.',
      funFact: 'Chim bố ấp quả trứng duy nhất trên mu bàn chân dưới nếp da ấm suốt hơn 60 ngày nhịn ăn giữa bão tuyết.'
    },
    {
      id: 'african-lion',
      name: 'Sư tử châu Phi',
      scientificName: 'Panthera leo',
      animalClass: 'mammal',
      classLabel: 'Thú có vú',
      habitat: 'savanna',
      habitatLabel: 'Thảo nguyên Savanna và đồng cỏ bán khô hạn',
      status: 'VU',
      statusLabel: 'Sắp nguy cấp (VU)',
      diet: 'Động vật ăn thịt (linh dương đầu bò, ngựa vằn, trâu rừng)',
      lifespan: '10 – 15 năm trong tự nhiên',
      maxLifespan: 15,
      size: 'Dài 1,7 – 2,5 m • Nặng 150 – 250 kg (con đực)',
      region: 'Đông Phi và Nam Phi (Tanzania, Kenya, Nam Phi)',
      image: './assets/images/lion.jpg',
      alt: 'Ảnh chụp thực tế Sư tử châu Phi đực với bờm rậm đặc trưng',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Panthera leo - African Lion.jpg)',
      summary: 'Loài mèo lớn duy nhất sống theo bầy đàn xã hội chặt chẽ, giữ vai trò điều tiết quần thể ăn cỏ trên thảo nguyên.',
      funFact: 'Tiếng gầm của sư tử có thể nghe rõ từ khoảng cách 8 km để đánh dấu lãnh thổ và liên lạc với các thành viên trong đàn.'
    },
    {
      id: 'polar-bear',
      name: 'Gấu Bắc Cực',
      scientificName: 'Ursus maritimus',
      animalClass: 'mammal',
      classLabel: 'Thú có vú',
      habitat: 'polar',
      habitatLabel: 'Biển băng Bắc Cực và vùng bờ biển băng giá',
      status: 'VU',
      statusLabel: 'Sắp nguy cấp (VU)',
      diet: 'Động vật ăn thịt (chủ yếu hải cẩu vòng)',
      lifespan: '20 – 25 năm',
      maxLifespan: 25,
      size: 'Dài 2,4 – 3 m • Nặng 350 – 700 kg',
      region: 'Vòng Bắc Cực (Canada, Greenland, Na Uy, Nga, Alaska)',
      image: './assets/images/polar-bear.jpg',
      alt: 'Ảnh chụp thực tế Gấu Bắc Cực trên vùng băng tuyết Bắc Cực',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Polar bear aka Ursus maritimus.jpg)',
      summary: 'Loài thú ăn thịt trên cạn lớn nhất, thích nghi tuyệt đối với cái lạnh nhờ lớp mỡ dày tới 10 cm và bộ lông rỗng giữ nhiệt.',
      funFact: 'Dưới lớp lông trông như màu trắng, làn da thật sự của gấu Bắc Cực có màu đen để hấp thụ tối đa nhiệt từ ánh nắng.'
    },
    {
      id: 'bottlenose-dolphin',
      name: 'Cá heo mũi chai',
      scientificName: 'Tursiops truncatus',
      animalClass: 'marine',
      classLabel: 'Sinh vật biển',
      habitat: 'ocean',
      habitatLabel: 'Vùng biển ven bờ và đại dương ôn đới – nhiệt đới',
      status: 'LC',
      statusLabel: 'Ít quan tâm (LC)',
      diet: 'Cá biển, mực và động vật giáp xác',
      lifespan: '40 – 50 năm',
      maxLifespan: 50,
      size: 'Dài 2,5 – 3,8 m • Bơi nhanh tới 35 km/h',
      region: 'Các vùng biển ấm và ôn đới trên toàn cầu',
      image: './assets/images/dolphin.jpg',
      alt: 'Ảnh chụp thực tế Cá heo mũi chai ngoi lên trên mặt biển',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Tursiops truncatus 01-cropped.jpg)',
      summary: 'Loài thú biển nổi tiếng thông minh, giao tiếp bằng hệ thống huýt sáo đặc trưng và định vị con mồi bằng sóng siêu âm.',
      funFact: 'Mỗi cá thể cá heo mũi chai tạo ra một "tiếng huýt chữ ký" riêng biệt giống như tên gọi để đàn nhận ra nhau.'
    },
    {
      id: 'komodo-dragon',
      name: 'Rồng Komodo',
      scientificName: 'Varanus komodoensis',
      animalClass: 'reptile',
      classLabel: 'Bò sát',
      habitat: 'forest',
      habitatLabel: 'Rừng khô nhiệt đới, trảng cỏ và bờ biển núi lửa',
      status: 'EN',
      statusLabel: 'Nguy cấp (EN)',
      diet: 'Động vật ăn thịt (hươu Timor, lợn rừng, xác động vật)',
      lifespan: '30 năm',
      maxLifespan: 30,
      size: 'Dài tới 3 m • Nặng 70 – 90 kg',
      region: 'Quần đảo Komodo, Rinca, Flores (Indonesia)',
      image: './assets/images/komodo-dragon.jpg',
      alt: 'Ảnh chụp thực tế Rồng Komodo trong tự nhiên tại Indonesia',
      photoCredit: 'Ảnh thực tế: Wikimedia Commons (Komodo dragon.jpg)',
      summary: 'Loài thằn lằn lớn nhất còn sinh tồn trên Trái Đất, có chiếc lưỡi chẻ đánh hơi con mồi từ khoảng cách nhiều kilômét.',
      funFact: 'Rồng Komodo sở hữu tuyến nọc độc ở hàm dưới giúp làm giảm huyết áp và ngăn đông máu ở con mồi.'
    }
  ],
  stories: [
    {
      id: 'tiger-corridors',
      tag: 'Bảo tồn trên cạn',
      date: 'Chuyên đề 01 • Rừng châu Á',
      title: 'Hành lang xanh giúp kết nối lại quần thể hổ hoang dã',
      image: './assets/images/tiger.jpg',
      alt: 'Hổ Bengal di chuyển trong rừng',
      excerpt: 'Việc nối liền các khu bảo tồn bị chia cắt đóng vai trò sống còn để hổ tìm kiếm lãnh thổ và duy trì đa dạng di truyền.',
      paragraphs: [
        'Sự thu hẹp diện tích rừng tự nhiên khiến nhiều quần thể hổ bị cô lập thành các nhóm nhỏ, làm gia tăng nguy cơ giao phối cận huyết và xung đột với con người.',
        'Các dự án hành lang sinh thái tại Nam Á và Đông Nam Á đang trồng phục hồi dải rừng bản địa nối giữa các vườn quốc gia, đồng thời lắp đặt camera giám sát tự động.',
        'Khi sinh cảnh được kết nối và nguồn con mồi tự nhiên như nai, lợn rừng phục hồi, mật độ hổ hoang dã ghi nhận dấu hiệu tăng trưởng bền vững.'
      ]
    },
    {
      id: 'ocean-turtles',
      tag: 'Bảo tồn đại dương',
      date: 'Chuyên đề 02 • Biển nhiệt đới',
      title: 'Rùa biển xanh và sứ mệnh bảo vệ thảm cỏ biển',
      image: './assets/images/sea-turtle.jpg',
      alt: 'Rùa biển xanh bơi dưới biển',
      excerpt: 'Hạn chế rác thải nhựa đại dương và bảo vệ bãi cát đẻ trứng là chìa khóa cứu những chuyến di cư xuyên đại dương của rùa biển.',
      paragraphs: [
        'Rùa biển xanh gặm các ngọn cỏ biển già, kích thích thảm cỏ phát triển mạnh và giữ ổn định trầm tích đáy biển.',
        'Tuy nhiên, ánh sáng nhân tạo ven bờ biển khiến rùa con mới nở mất phương hướng, còn túi ni-lông trôi nổi dễ bị nhầm với sứa biển.',
        'Nhiều khu bảo tồn biển đã thành lập trạm ấp trứng tự nhiên, tắt đèn ven biển vào mùa sinh sản và phối hợp ngư dân thả lưới an toàn cho rùa.'
      ]
    },
    {
      id: 'arctic-ice',
      tag: 'Khí hậu & Vùng cực',
      date: 'Chuyên đề 03 • Bắc Cực',
      title: 'Biến đổi khí hậu thu hẹp mùa săn mồi của gấu Bắc Cực',
      image: './assets/images/polar-bear.jpg',
      alt: 'Gấu Bắc Cực trên băng',
      excerpt: 'Băng biển tan sớm vào mùa xuân khiến gấu Bắc Cực phải bơi quãng đường dài hơn để tìm kiếm nguồn thức ăn dự trữ cho mùa hè.',
      paragraphs: [
        'Khác với nhiều loài gấu khác, gấu Bắc Cực phụ thuộc trực tiếp vào mặt băng trôi trên đại dương để săn hải cẩu tích lũy lớp mỡ dày.',
        'Số liệu quan trắc cho thấy thời gian đóng băng hàng năm đang rút ngắn lại, buộc nhiều cá thể phải lên bờ sớm hơn và tiêu hao nhiều năng lượng.',
        'Giảm phát thải khí nhà kính toàn cầu cùng quản lý xung đột người – gấu tại các thị trấn vùng cực là biện pháp bảo vệ lâu dài cho loài thú biểu tượng này.'
      ]
    }
  ],
  quizQuestions: [
    {
      question: 'Loài động vật nào hiện là sinh vật lớn nhất từng sống trên Trái Đất?',
      options: [
        'Voi thảo nguyên châu Phi',
        'Cá voi xanh',
        'Gấu Bắc Cực',
        'Hổ Bengal'
      ],
      correctIndex: 1,
      explanation: 'Cá voi xanh (Balaenoptera musculus) có thể đạt chiều dài tới 30 mét và nặng khoảng 150 – 180 tấn.'
    },
    {
      question: 'Làn da bên dưới lớp lông trắng của gấu Bắc Cực thực chất có màu gì?',
      options: [
        'Màu hồng nhạt',
        'Màu trắng hoàn toàn',
        'Màu đen để hấp thụ nhiệt từ ánh nắng',
        'Màu xanh xám'
      ],
      correctIndex: 2,
      explanation: 'Gấu Bắc Cực có làn da màu đen bên dưới lớp lông trong suốt rỗng ruột để giữ nhiệt tối đa ở vùng cực.'
    },
    {
      question: 'Trong Sách Đỏ IUCN, ký hiệu "EN" đại diện cho cấp độ bảo tồn nào?',
      options: [
        'Ít quan tâm (Least Concern)',
        'Sắp nguy cấp (Vulnerable)',
        'Nguy cấp (Endangered)',
        'Tuyệt chủng hoàn toàn (Extinct)'
      ],
      correctIndex: 2,
      explanation: 'EN là viết tắt của Endangered (Nguy cấp), cảnh báo loài có nguy cơ tuyệt chủng rất cao trong tự nhiên.'
    },
    {
      question: 'Loài chim cánh cụt hoàng đế giữ ấm cho trứng giữa mùa đông Nam Cực bằng cách nào?',
      options: [
        'Đào hang sâu dưới băng',
        'Xây tổ bằng cành cây khô',
        'Chim bố ấp trứng trên mu bàn chân dưới nếp da ấm',
        'Di cư sang vùng biển nhiệt đới để đẻ trứng'
      ],
      correctIndex: 2,
      explanation: 'Chim cánh cụt hoàng đế bố ấp trứng trên mu bàn chân và che phủ bằng nếp da ấm suốt hơn 60 ngày mùa đông.'
    },
    {
      question: 'Loài thằn lằn lớn nhất còn sinh tồn trên Trái Đất hiện nay là loài nào?',
      options: [
        'Kỳ đà hoa',
        'Rồng Komodo',
        'Tắc kè hoa Madagascar',
        'Rùa biển xanh'
      ],
      correctIndex: 1,
      explanation: 'Rồng Komodo (Varanus komodoensis) tại Indonesia có thể dài tới 3 mét và nặng 70 – 90 kg.'
    },
    {
      question: 'Cá heo mũi chai sử dụng cơ chế nào để nhận diện từng cá thể trong đàn?',
      options: [
        'Thay đổi màu sắc vây lưng',
        'Phát ra tiếng huýt chữ ký riêng biệt cho mỗi cá thể',
        'Dùng râu cảm ứng trên mõm',
        'Chỉ liên lạc bằng cách đập đuôi xuống nước'
      ],
      correctIndex: 1,
      explanation: 'Mỗi cá thể cá heo mũi chai phát triển một "tiếng huýt chữ ký" độc đáo giúp các thành viên gọi và nhận ra nhau.'
    },
    {
      question: 'Đặc điểm nào trên lông hổ Bengal giúp chúng tương tự như dấu vân tay của con người?',
      options: [
        'Độ dài lông đuôi',
        'Hoa văn các đường sọc vằn trên lông và da hoàn toàn độc nhất ở từng cá thể',
        'Số lượng ria mép trên má',
        'Màu sắc của móng vuốt'
      ],
      correctIndex: 1,
      explanation: 'Không có hai cá thể hổ nào sở hữu hoa văn vằn giống hệt nhau; các đường sọc còn in trực tiếp xuống lớp da bên dưới.'
    },
    {
      question: 'Đôi tai cực lớn của voi thảo nguyên châu Phi có vai trò đặc biệt nào ngoài thính giác?',
      options: [
        'Giúp voi bay lượn ngắn khi chạy nhanh',
        'Chứa mạng lưới mạch máu dày giúp tản nhiệt làm mát cơ thể',
        'Dự trữ nước uống trong mùa khô',
        'Phát ra sóng siêu âm săn mồi ban đêm'
      ],
      correctIndex: 1,
      explanation: 'Khi voi vẫy tai, máu chảy qua các mạch máu sát bề mặt da tai được làm mát nhanh chóng dưới khí hậu nóng bức.'
    },
    {
      question: 'Vì sao báo tuyết không thể phát ra tiếng gầm vang lớn như hổ hay sư tử?',
      options: [
        'Vì chúng sống ở vùng thiếu oxy trên núi cao',
        'Vì cấu tạo dây thanh quản khác biệt không tạo được âm gầm',
        'Vì chúng chỉ giao tiếp bằng chuyển động đuôi',
        'Vì phổi của chúng quá nhỏ'
      ],
      correctIndex: 1,
      explanation: 'Báo tuyết thiếu phần dây thanh quản đàn hồi đặc thù của nhóm mèo gầm nên chỉ phát ra tiếng rít, rừ và khò khè.'
    },
    {
      question: 'Rùa biển xanh cái trưởng thành định vị đường quay lại đúng bãi biển nơi mình sinh ra để đẻ trứng bằng cách nào?',
      options: [
        'Nhờ ghi nhớ các rạn san hô nhân tạo',
        'Cảm nhận từ trường Trái Đất như một la bàn tự nhiên',
        'Bơi theo đàn cá voi xanh di cư',
        'Dựa vào hướng gió mùa đông bắc'
      ],
      correctIndex: 1,
      explanation: 'Rùa biển có khả năng cảm nhận cường độ và góc nghiêng của từ trường Trái Đất để định vị chính xác bãi sinh sản.'
    },
    {
      question: 'Gấu trúc khổng lồ dành khoảng bao nhiêu giờ mỗi ngày để ăn trúc tươi?',
      options: [
        'Khoảng 1 – 2 giờ',
        'Khoảng 3 – 4 giờ',
        'Khoảng 10 – 14 giờ',
        'Chỉ ăn 30 phút vào ban đêm'
      ],
      correctIndex: 2,
      explanation: 'Vì thân lá trúc ít năng lượng, gấu trúc phải ăn liên tục 10 – 14 giờ mỗi ngày (12 – 38 kg trúc).'
    },
    {
      question: 'Tiếng gầm của sư tử châu Phi trên thảo nguyên có thể vang xa khoảng bao nhiêu kilômét?',
      options: [
        'Khoảng 500 mét',
        'Khoảng 2 km',
        'Khoảng 8 km',
        'Khoảng 50 km'
      ],
      correctIndex: 2,
      explanation: 'Tiếng gầm uy lực của sư tử có thể truyền đi tới 8 km để khẳng định lãnh thổ và triệu tập các thành viên trong đàn.'
    },
    {
      question: 'Loài chim săn mồi nào trong danh mục có thể đạt tốc độ bổ nhào lên tới 240 km/h?',
      options: [
        'Chim cánh cụt hoàng đế',
        'Đại bàng vàng',
        'Hải âu cổ rụt',
        'Bồ nông trắng'
      ],
      correctIndex: 1,
      explanation: 'Đại bàng vàng (Aquila chrysaetos) nổi tiếng với những cú bổ nhào từ trên cao với tốc độ tới 240 km/h để bắt mồi.'
    },
    {
      question: 'Trong Sách Đỏ IUCN, cấp độ "VU" (Vulnerable) mang ý nghĩa gì?',
      options: [
        'An toàn tuyệt đối trong tự nhiên',
        'Sắp nguy cấp — đối mặt nguy cơ tuyệt chủng cao trong tương lai gần',
        'Đã tuyệt chủng ngoài tự nhiên',
        'Loài ngoại lai xâm hại'
      ],
      correctIndex: 1,
      explanation: 'VU (Sắp nguy cấp) cảnh báo quần thể đang suy giảm và có nguy cơ cao chuyển sang nhóm Nguy cấp nếu không được bảo vệ.'
    },
    {
      question: 'Món ăn chiếm tỷ lệ chủ đạo trong thực đơn của cá voi xanh là sinh vật nào?',
      options: [
        'Cá ngừ đại dương và cá mập nhỏ',
        'Nhuyễn thể krill lọc qua tấm sừng hàm',
        'Rong biển và cỏ biển ven bờ',
        'Hải cẩu vòng Bắc Cực'
      ],
      correctIndex: 1,
      explanation: 'Dù là động vật lớn nhất hành tinh, cá voi xanh lại ăn các loài nhuyễn thể krill bé nhỏ với số lượng hàng tấn mỗi ngày.'
    },
    {
      question: 'Cơ chế tự vệ hoặc săn mồi đặc biệt nào mới được khoa học xác nhận ở rồng Komodo?',
      options: [
        'Phun lửa từ tuyến cổ họng',
        'Sở hữu tuyến nọc độc ở hàm dưới làm tụt huyết áp và chống đông máu ở con mồi',
        'Phóng gai độc từ đuôi',
        'Phát ra xung điện dưới nước'
      ],
      correctIndex: 1,
      explanation: 'Rồng Komodo có tuyến nọc độc ở hàm dưới tiết chất làm giảm huyết áp và ngăn đông máu, khiến con mồi nhanh kiệt sức.'
    }
  ]
};
