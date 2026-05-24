const ProfileInfoCard = ({ title, children }) => {
  return (
    <div className="bg-white rounded-2xl shadow p-4 space-y-2">

      <h3 className="text-sm font-semibold text-gray-500">
        {title}
      </h3>

      <div className="text-gray-800">
        {children}
      </div>

    </div>
  )
}

export default ProfileInfoCard