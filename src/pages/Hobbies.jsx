import { Link } from 'react-router-dom'

const hobbies = [
  { id: 'gaming', title: 'გეიმინგი', emoji: '🎮', short: 'ვიდეო თამაშები და ესპორტი' },
  { id: 'music', title: 'მუსიკა', emoji: '🎵', short: 'გიტარა და პლეილისტები' },
  { id: 'coding', title: 'კოდინგი', emoji: '💻', short: 'პეტ პროექტები და ექსპერიმენტები' },
  { id: 'travel', title: 'მოგზაურობა', emoji: '✈️', short: 'ახალი ადგილები და კულტურა' },
]

function Hobbies() {
  return (
    <div className="page">
      <h1 className="page-title">ჩემი ჰობიები</h1>
      <div className="hobbies-grid">
        {hobbies.map(hobby => (
          <Link to={`/hobbies/${hobby.id}`} className="hobby-card" key={hobby.id}>
            <div className="hobby-emoji">{hobby.emoji}</div>
            <h2>{hobby.title}</h2>
            <p>{hobby.short}</p>
            <span className="hobby-more">დეტალურად →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Hobbies