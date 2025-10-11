import React from 'react'

const HomePage = () => {

  const skills = ["HTML", "CSS", "Javascript", "React", "Node.js", "Tailwind", "MongoDB", "Express"]

  return (
    <div className="bg-gray-200 font-mono min-h-screen flex items-center justify-center">
      <div className="bg-orange-500 border-3 shadow-lg rounded-lg p-8 max-w-3xl w-full m-3">
        <h1 className="text-4xl font-bold text-center text-white mb-4">Arya Benade</h1>
        <p className="text-center text-xl  text-white mb-2 font-bold">Full Stack Developer</p>
        <p className="text-center text-xl  text-white mb-4 font-bold">
          Currently working as a Frontend Developer Intern at CareerMux
        </p>
        <div className="text-white">
          <h2 className="font-bold text-xl mb-2">Skills:</h2>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <div key={index} className='flex justify-center border-3 border-yellow-300 rounded-2xl px-5 py-3'>
                <li key={index}
                  className='font-bold text-xl'>{skill}</li>
              </div>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default HomePage
