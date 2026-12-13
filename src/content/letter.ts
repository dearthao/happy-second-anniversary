import photo1 from '../../photos/1.jpg';
import photo2 from '../../photos/2.JPG';
import photo3 from '../../photos/3.JPG';
import photo4 from '../../photos/4.jpg';
import photo5 from '../../photos/5.jpg';
import photo6 from '../../photos/6.JPG';

export type ChinIconKind =
  | 'sage'
  | 'sunset'
  | 'sky'
  | 'blush'
  | 'stars'
  | 'camera';

export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  /** Icon rendered in the white Polaroid margin below the photo */
  icon: ChinIconKind;
  /** Framing mode inside the Polaroid window */
  fit?: 'cover' | 'contain' | 'square';
  /** Custom CSS object-position when fit is 'cover' */
  objectPosition?: string;
}

export interface LetterContent {
  title: string;
  yearBadge: string;
  paragraphs: string[];
  closing: string;
}

export const CARD_CONFIG = {
  /** Subtle cream pill shown near the top of the cover artwork */
  coverBadge: 'Happy 2nd Anniversary',
  /** Envelope front greeting */
  envelopeTo: 'To Thanh Thảo ❤️',
};

/**
 * Editable placeholder letter.
 * Replace these paragraphs with your real message, or run `npm run encrypt-letter`
 * to encrypt this content into `.env` before deploying to GitHub Pages.
 */
export const DEFAULT_LETTER: LetterContent = {
  title: 'From vanh with ❤️',
  yearBadge: 'Year 2',
  paragraphs: [
    'Hiu hiu nhanh quá mới vậy thui mà đã 2 năm yêu nhau rùi. Lại thêm 1 năm nữa phải xin lũi mình vì ko thể ở bên cạnh mình trong ngày kỉ niệm của 2 đứa hic 😢. Mong mình sẽ thông cảm cho anh thêm lần này nữa hic.',
    'Năm vừa rùi thật sự là 1 năm mà anh siêu tự hào về mình. Mình vừa đỗ thạc sĩ, vừa đi học 2 trường, vừa giúp bố mẹ công việc của trường mà vẫn có thể đi làm giáo viên mầm non nữa. Thật sự là quá siêu vì đến giờ anh vẫn chưa hiểu được mình đã làm những việc đó cùng lúc như thế nào nữa. Mỗi lần mình gửi ảnh chăm mấy đứa nhỏ, dạy chúng nó học rùi chơi với chúng nó anh thấy dễ thương vô cùng. 1 phần là vì bọn nhỏ dễ thương nhưng mà phần nhiều hơn là được thấy mình được làm những việc mà mình thật sự yêu thích nó. Có nhiều lần mình cũng phàn nàn về chỗ trường nhưng mà vì mình dành nhiều tình cảm cho bọn nhỏ nên mình quyết định vẫn ở lại thêm làm anh cũng có chút ghen tị đó 🙄. Nhưng thui ko sao miễn mình thấy vui và yêu thích nó là dc, anh sẽ tạm bỏ qua cho tụi nhỏ đó.',
    '1 năm vừa rùi chắc có lẽ là khoảng thời gian khó khăn nhất của 2 đứa vì vừa ở xa nhau mà lại còn lệch nhau nhiều múi giờ nữa. Phần lớn thời gian anh không thể có mặt bên cạnh mình mà chỉ có thể nhắn tin hoặc call với nhau mỗi cuối tuần hic 😢. Nhưng anh mong là mình vẫn có thể cảm nhận được tình cảm mà anh dành cho mình đang ngày 1 nhiều lên chứ ko hề ít đi chút nào. Anh hứa là từ năm sau trở đi anh sẽ luôn ở cạnh để cùng mình đón ngày kỉ niệm của 2 đứa. Hy vọng mình cũng có cùng suy nghĩ với anh và tiếp tục ở bên cạnh anh để giúp anh có thể thực hiện được điều đó nhá 😘.',
    'Lúc nào anh cũng biết ơn và trân trọng mình vì đã luôn yêu thương, tin tưởng và ở bên cạnh anh để chăm chút cho tình yêu của bọn mình. Anh sẽ cố gắng để có thể về với mình sớm nhất có thể nên mình chịu khó chờ anh thêm 1 chút xíu nữa nhá, đừng bỏ cuộc vì anh tin là nó đã rất gần rùi hì 😘.',
    'Happy our 2nd anniversary. Iu em rất nhìu 😘😘😘',
  ],
  closing: 'To ny xinh thanhthao ❤️',
};

/**
 * Inside-left interactive Polaroid memory stack using photos from `/photos`.
 */
export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 'photo-1',
    src: photo1,
    alt: 'Starry photobooth two-panel strip',
    icon: 'stars',
    fit: 'cover',
    objectPosition: '50% 24%',
  },
  {
    id: 'photo-2',
    src: photo2,
    alt: 'Convex street mirror selfie together',
    icon: 'sunset',
    fit: 'cover',
    objectPosition: '50% 15%',
  },
  {
    id: 'photo-3',
    src: photo3,
    alt: 'Bangkok Gentlebooth newspaper memory',
    icon: 'camera',
    fit: 'contain',
  },
  {
    id: 'photo-4',
    src: photo4,
    alt: 'Dressed up smiling together with finger heart',
    icon: 'sky',
    fit: 'cover',
    objectPosition: '64% 38%',
  },
  {
    id: 'photo-5',
    src: photo5,
    alt: 'Four-panel pink photobooth collage',
    icon: 'blush',
    fit: 'square',
  },
  {
    id: 'photo-6',
    src: photo6,
    alt: 'Matcha cafe mirror selfie together',
    icon: 'sage',
    fit: 'cover',
    objectPosition: '50% 48%',
  },
];
