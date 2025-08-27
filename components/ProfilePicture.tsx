'use client'

import Image from 'next/image'
import { useState } from 'react'

const ProfilePicture = () => {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full opacity-20 blur-3xl scale-110"></div>
      
      {/* Profile image container */}
      <div className="relative z-10">
        <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl">
          {/* Your Profile Picture */}
          {imageError ? (
            // Fallback placeholder if image fails to load
            <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-blue-600 mb-2">👨‍💻</div>
                <div className="text-sm text-blue-500 font-medium">Alamin Hossain</div>
                <div className="text-xs text-blue-400 mt-1">Senior Frontend Engineer</div>
              </div>
            </div>
          ) : (
            <Image
              src="/images/alamin-profile.jpg"
              alt="Alamin Hossain - Senior Frontend Engineer"
              width={400}
              height={400}
              className="w-full h-full object-cover"
              priority
              onError={() => setImageError(true)}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default ProfilePicture
