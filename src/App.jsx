import React from 'react'
import Navbar from './components/Navbar'
import Heading from './components/Heading'
import Card from './components/Card'

const App = () => {
  const profiles = [
  {
    id: 1,
    name: "Pranjal Yadav",
    status: "Online",
    statusColor: "#32CD32",
    image: "https://i.ibb.co/KxsxvRVC/image.png",
    age: 18,
    bio: "looking for a friend",
    tag1: "Cute",
    tag2: "Caring",
    tag3: "Cuck",
    about:
      "JEE dropper looking for a genuine friend. He became a sissy little boy after getting cheated by ex."
  },
  {
    id: 2,
    name: "Suhani Yadav",
    status: "Offline",
    statusColor: "#808080",
    image: "https://i.ibb.co/kCm1KJx/image.png",
    bio: "looking for a boyfriend",
    age: 19,
    tag1: "Alcoholic",
    tag2: "Midget",
    tag3: "good girl",
    about:
      "Engineering student who is desperately in search of a boyfriend. Loves taking sips of diet cock."
  },
  {
    id: 3,
    name: "Teju",
    status: "Online",
    statusColor: "#32CD32",
    image: "https://i.ibb.co/ym5M09qr/image.png",
    bio: "looking for a gay",
    age: 19,
    tag1: "Artist",
    tag2: "Fartist ",
    tag3: "Gay",
    about:
      "Loves singing, fingering guitar and himself. Looking for a guy to get sloppy head."
  },
  {
    id: 4,
    name: "Hritika",
    status: "Offline",
    statusColor: "#808080",
    image: "https://i.ibb.co/9H5978XW/image.png",
    bio: "looking for peace",
    age: 18,
    tag1: "ragebaiter",
    tag2: "bisexual",
    tag3: "freaky",
    about:
      "A freaky ass student who can't control herself after meeting a girl"
  },
  {
    id: 5,
    name: "Apurva",
    status: "Online",
    statusColor: "#32CD32",
    image: "https://i.ibb.co/XkbsH5ht/image.png",
    bio: "looking for a pretty girl",
    age: 19,
    tag1: "Lesbian",
    tag2: "Baddie",
    tag3: "Man Beater",
    about:
      "Mogger baddie straight up rizzing bitches everywhere and beats men."
  },
  {
    id: 6,
    name: "Piyush",
    status: "Online",
    statusColor: "#32CD32",
    image: "https://i.ibb.co/whg1K9y9/image.png",
    bio: "looking for anything.",
    age: 18,
    tag1: "horny",
    tag2: "femboy",
    tag3: "Master Baiter",
    about:
      "College student who fucks with anything, Loves playing with big balls of Teju"
  },
  {
    id: 8,
    name: "Pred etor",
    status: "Online",
    statusColor: "#32CD32",
    image: "https://randomuser.me/api/portraits/men/8.jpg",
    bio: "looking for kids",
    age: 47,
    tag1: "Fitness",
    tag2: "Grooming",
    tag3: "kids",
    about:
      "Random ass unc."
  },

];

  return (
    <>
      <Navbar></Navbar>
      <Heading></Heading>

      <div className="parent">
      {profiles.map((elem) => (
        <Card
          key={elem.id}
          name={elem.name}
          status={elem.status}
          statusColor={elem.statusColor}
          image={elem.image}
          age={elem.age}
          tag1={elem.tag1}
          tag2={elem.tag2}
          tag3={elem.tag3}
          about={elem.about}
          bio={elem.bio}
        />
      ))}

      </div>
    </>
  )
}

export default App