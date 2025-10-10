import React from 'react'

const HomePage = () => {
  return (
    <div className="bg-gray-300 min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">Arya Benade</h1>
        <p className="text-center text-gray-600 mb-2">Full Stack Developer</p>
        <p className="text-center text-gray-600 mb-4">
          Currently working as a Frontend Developer Intern at CareerMux
        </p>
        <div className="text-gray-700">
          <h2 className="font-semibold mb-2">Skills:</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Node.js</li>
            <li>Tailwind</li>
            <li>MongoDB</li>
            <li>Express</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default HomePage