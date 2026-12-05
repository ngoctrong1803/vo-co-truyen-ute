import heroImage from '../assets/images/trang-chu/anh-bia/doi-dien-vo.jpg'
import introImage from '../assets/images/trang-chu/gioi-thieu-ngan/vo-sinh-chao.jpg'
import trainingImage from '../assets/images/lo-trinh-tap-luyen/buoi-tap/buoi-tap-ute.png'

export const activities = [
  {
    id: 'thi-thang-dai', title: 'Thi thăng đai',
    description: 'Đánh giá kết quả và ghi nhận sự tiến bộ của võ sinh.',
    detail: 'Thi thăng đai là dịp để mỗi võ sinh nhìn lại quá trình tập luyện, thể hiện những kỹ thuật đã học và nhận góp ý để tiếp tục tiến bộ. Từng bước trưởng thành được ghi nhận bằng sự kiên trì, tinh thần kỷ luật và thái độ tôn trọng trên sân tập.',
    fallbackImage: trainingImage,
    fallbackAlt: 'Các thành viên CLB tập võ cổ truyền ngoài sân vào buổi tối',
    fallbackCaption: 'Hình ảnh buổi tập của CLB Võ cổ truyền UTE',
  },
  {
    id: 'bieu-dien-vo-thuat', title: 'Biểu diễn & giao lưu võ thuật',
    imageFolder: 'bieu-dien-giao-luu-anh-dai-dien',
    description: 'Lan tỏa vẻ đẹp võ cổ truyền qua biểu diễn, đồng thời kết nối và học hỏi cùng cộng đồng yêu võ Việt.',
    detail: 'Những tiết mục biểu diễn đưa nét đẹp của võ cổ truyền đến gần hơn với khán giả. Qua các buổi giao lưu, thành viên có thêm cơ hội học hỏi, chia sẻ kinh nghiệm và gặp gỡ những người cùng yêu mến võ Việt.',
    fallbackImage: heroImage,
    fallbackAlt: 'Đội Võ cổ truyền UTE biểu diễn trên sân khấu',
    fallbackCaption: 'Đội biểu diễn võ thuật của CLB',
    subactivities: [
      {
        id: 'giao-luu-cac-clb', title: 'Giao lưu các CLB',
        paragraphs: [
          'Những buổi giao lưu là dịp để thành viên CLB gặp gỡ các câu lạc bộ bạn và cùng chia sẻ niềm yêu thích võ cổ truyền. Qua việc tập luyện, trao đổi kỹ thuật và trò chuyện, mỗi người có thêm góc nhìn mới về hành trình học võ.',
          'Tinh thần cởi mở, tôn trọng và học hỏi giúp các buổi gặp gỡ trở thành cơ hội kết nối, để tình bạn giữa những người yêu võ Việt tiếp tục được vun đắp ngoài sân tập.',
        ],
      },
      {
        id: 'bieu-dien-hoi-dong-huong', title: 'Biểu diễn hội đồng hương',
        paragraphs: [
          'Qua những chương trình của các hội đồng hương, CLB có dịp mang võ cổ truyền đến gần hơn với cộng đồng. Mỗi tiết mục là kết quả của quá trình tập luyện và phối hợp giữa các thành viên.',
        ],
        articles: [
          {
            id: 'bieu-dien-hoi-dong-huong-binh-dinh', title: 'Hội đồng hương Bình Định',
            paragraphs: [
              'Những buổi biểu diễn cùng Hội đồng hương Bình Định là dịp để các thành viên giới thiệu bài quyền, binh khí và tinh thần võ cổ truyền Việt Nam đến khán giả. Sự phối hợp của cả đội trên sân khấu được xây dựng từ nhiều buổi tập và sự hỗ trợ lẫn nhau.',
              'Mỗi lần tham gia chương trình cũng mang lại cho võ sinh thêm trải nghiệm biểu diễn, sự tự tin và những cuộc gặp gỡ đáng nhớ.',
            ],
          },
          {
            id: 'bieu-dien-hoi-dong-huong-hoai-nhon-nam', title: 'Hội đồng hương Hoài Nhơn Nam',
            fallbackImage: heroImage,
            fallbackAlt: 'Đội Võ cổ truyền UTE biểu diễn tại chương trình Hội đồng hương Hoài Nhơn Nam',
            fallbackCaption: 'Biểu diễn tại Hội đồng hương Hoài Nhơn Nam',
            paragraphs: [
              'Tại chương trình của Hội đồng hương Hoài Nhơn Nam, CLB mang đến những tiết mục võ thuật thể hiện sự mạnh mẽ, nhịp nhàng và nét đẹp của võ Việt. Đây là cơ hội để thành viên cùng nhau chuẩn bị, bước lên sân khấu và chia sẻ niềm đam mê với cộng đồng.',
              'Từ lúc tập luyện đến khi hoàn thành phần trình diễn, mỗi người đều góp sức tạo nên một kỷ niệm chung của tập thể.',
            ],
          },
        ],
      },
      {
        id: 'thi-dau-giai-vo-co-truyen', imageFolder: 'giai-dau', title: 'Thi đấu các giải võ cổ truyền',
        paragraphs: [
          'Các giải võ cổ truyền là dịp để võ sinh vận dụng những kỹ thuật đã rèn luyện và thử sức trong môi trường thi đấu. Quá trình chuẩn bị giúp mỗi người tập trung hơn vào từng động tác, giữ kỷ luật và học cách làm chủ bản thân.',
          'Dù kết quả ra sao, trải nghiệm thi đấu vẫn mang lại những bài học quý về bản lĩnh, sự kiên trì và tinh thần tôn trọng đối thủ.',
        ],
      },
    ],
  },
  {
    id: 'hoat-dong-ngoai-khoa', title: 'Hoạt động ngoại khóa',
    description: 'Cùng leo núi, du lịch bụi và chia sẻ những trải nghiệm ngoài sân tập.',
    detail: 'Bên cạnh giờ tập võ, những chuyến đi cùng nhau mang đến dịp để thành viên khám phá, sẻ chia và hiểu nhau hơn. Từ những cung đường leo núi đến hành trình du lịch bụi, mỗi trải nghiệm đều góp phần làm nên sự gắn bó của CLB.',
    fallbackImage: introImage,
    fallbackAlt: 'Thành viên CLB tại một sự kiện về võ cổ truyền Việt Nam',
    fallbackCaption: 'Thành viên CLB tại sự kiện về võ cổ truyền',
    subactivities: [
      {
        id: 'leo-nui', imageFolder: 'hoat-dong-ngoai-khoa/leo-nui', title: 'Leo núi',
        paragraphs: [
          'Những chuyến leo núi đưa các thành viên ra khỏi nhịp sinh hoạt thường ngày để cùng chinh phục một cung đường mới. Trên hành trình ấy, mỗi người có dịp rèn sức bền, giữ tinh thần chủ động và quan tâm đến bạn đồng hành.',
          'Khi cùng nhau đi qua những đoạn đường khó và chia sẻ niềm vui ở điểm đến, tinh thần đoàn kết được nuôi dưỡng một cách tự nhiên, gần gũi.',
        ],
      },
      {
        id: 'du-lich-bui', imageFolder: 'hoat-dong-ngoai-khoa/du-lich-bui', title: 'Du lịch bụi',
        paragraphs: [
          'Du lịch bụi là dịp để các thành viên cùng khám phá những nơi mới với tinh thần linh hoạt và cởi mở. Việc chuẩn bị, di chuyển và trải nghiệm cùng nhau tạo thêm nhiều câu chuyện bên ngoài sân tập.',
          'Mỗi chuyến đi là một cơ hội để mọi người hiểu nhau hơn, biết sẻ chia trách nhiệm và lưu lại những kỷ niệm chung của tập thể.',
        ],
      },
    ],
  },
]
