import { Typewriter } from 'react-simple-typewriter'

const HeaderTypewriter = () => {
  return (
    <div className="text-center mt-5g ">
      <h1 className="md:text-3xl  font-semibold text-pink-600" >
        Welcome to{' '}
        <span className="bg-gradient-to-r  from-pink-600 to-violet-600 bg-clip-text text-transparent">
          <Typewriter
            words={['Freelance Zone', 'Your Dream Clients', 'Remote Projects','Build Relations Globally']}
            loop={0} // 0 = infinite
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </span>
      </h1>
    </div>
  )
}

export default HeaderTypewriter
