import React from 'react'

const Footer = () => {
    return (
        <footer className='bg-gray-900 text-gray-300 text-sm py-8 mt-10'>
            <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-24 px-6">
                <div>
                    <h2 className="font-semibold text-white mb-2 text-xl">
                        About Us
                    </h2>
                    <p className="text-gray-100 text-sm">
                        Welcome to Reporter Jobs, a dynamic job portal built to connect
                        talented professionals with top employers.
                    </p>

                </div>
                <div>
                    <h2 className="font-semibold text-white mb-2 text-xl">
                        For Candidates
                    </h2>
                    <ul className="space-y-1">
                        <li>My Profile</li>
                        <li>Favorite Jobs</li>
                        <li>Applied Jobs CV</li>
                        <li>Job Alerts</li>
                        <li>All Categories</li>
                    </ul>
                </div>
                <div>
                    <h2 className="font-semibold text-white mb-2 text-xl">
                        For Employers
                    </h2>
                    <ul className="space-y-1">
                        <li>My Profile</li>
                        <li>Favorite Jobs</li>
                        <li>Applied Jobs CV</li>
                        <li>Job Alerts</li>
                        <li>All Categories</li>
                    </ul>
                </div>
                <div>
                    <h2 className="font-semibold text-white mb-2 text-xl">
                        Contact Us
                    </h2>
                    <p className="text-gray-100 text-sm">Media And Communications<br/>Cammeron Street Awlo Bldg 7th Floor</p>
                    <p className="mt-2">mc.reporter@yahoo.com</p>
                    <a
              href="https://www.ethiopianreporter.com"
              className="text-red-500 hover:underline"
            >
              www.ethiopianreporter.com
            </a>
                </div>
            </div>
            <p className="text-center text-gray-100 mt-12">
          © Media and Communications Center. All Rights Reserved
        </p>
        </footer>
    )
}

export default Footer