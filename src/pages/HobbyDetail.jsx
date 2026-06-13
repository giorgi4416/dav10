import { useParams, Link } from 'react-router-dom'

const hobbyData = {
  gaming: {
    title: 'გეიმინგი',
    emoji: '🎮',
    description: 'ვიდეო თამაშები ჩემი ერთ-ერთი მთავარი გატაცებაა. ვთამაშობ როგორც სინგლ-პლეიერ, ასევე მულტიპლეიერ თამაშებს.',
    details: [
      'საყვარელი ჟანრი: RPG და სტრატეგია',
      'პლატფორმა: PC',
      'საყვარელი თამაში: The Witcher 3',
      'დღეში დაახლოებით 1-2 საათი',
    ],
  },
  music: {
    title: 'მუსიკა',
    emoji: '🎵',
    description: 'მუსიკა ჩემი ცხოვრების განუყოფელი ნაწილია. ვუსმენ და ვუკრავ გიტარაზე.',
    details: [
      'ინსტრუმენტი: გიტარა',
      'სტილი: როკი, ინდი',
      'საყვარელი ჯგუფი: Radiohead',
      '3 წელია ვუკრავ',
    ],
  },
  coding: {
    title: 'კოდინგი',
    emoji: '💻',
    description: 'კოდინგი პროფესიაცაა და ჰობიც. სიამოვნებით ვქმნი პეტ პროექტებს და ვსწავლობ ახალ ტექნოლოგიებს.',
    details: [
      'ძირითადი: React, JavaScript',
      'სწავლობ: TypeScript, Next.js',
      'საყვარელი ედიტორი: VS Code',
      'GitHub-ზე ყოველდღე ვასუბმიტებ',
    ],
  },
  travel: {
    title: 'მოგზაურობა',
    emoji: '✈️',
    description: 'ახალი ადგილების აღმოჩენა და განსხვავებული კულტურების გაცნობა ძალიან მიყვარს.',
    details: [
      'ნანახი ქვეყნები: 5+',
      'საყვარელი: ევროპა',
      'სტილი: ბეკპეკინგი',
      'შემდეგი: იაპონია',
    ],
  },
}

function HobbyDetail() {
  const { id } = useParams()
  const hobby = hobbyData[id]

  if (!hobby) {
    return (
      <div className="page not-found">
        <h1>404</h1>
        <p>ჰობი ვერ მოიძებნა</p>
        <Link to="/hobbies" className="link-btn github">უკან დაბრუნება</Link>
      </div>
    )
  }

  return (
    <div className="page">
      <Link to="/hobbies" className="back-link">← უკან</Link>
      <div className="hobby-detail">
        <div className="hobby-detail-header">
          <span className="hobby-emoji-large">{hobby.emoji}</span>
          <h1>{hobby.title}</h1>
        </div>
        <p className="hobby-desc">{hobby.description}</p>
        <ul className="hobby-list">
          {hobby.details.map((detail, i) => (
            <li key={i}>{detail}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default HobbyDetail