import user from "../assets/user.jpg" 

function Rigthside() {
  return (
    <div className="w-full pl-3 pt-10">
        <div className="flex justify-between gap-20  items-center"><div className="flex items-center"><img src={user} className="rounded-full w-17 h-17" alt="" /><div className=" pl-4"><p className="font-semibold">user1</p><p className="font-light text-lg text-gray-400">username</p></div></div><p className="font-semibold text-blue-400">Switch</p></div>
        <div className="flex justify-between py-3"><p className="font-semibold text-sm text-gray-400">Suggestions For You</p><p className="font-semibold text-sm">See All</p></div>
        <div className="flex justify-between gap-20  items-center py-0.5"><div className="flex  items-center"><img src={user} className="rounded-full w-10 h-10" alt="" /><div className=" pl-4"><p className="font-semibold">user1</p><p className="font-light text-sm text-gray-400">Followed by user2 + 6 more</p></div></div><p className="font-semibold text-blue-400">Follow</p></div>
        <div className="flex justify-between gap-20 items-center py-0.5"><div className="flex  items-center"><img src={user} className="rounded-full w-10 h-10" alt="" /><div className=" pl-4"><p className="font-semibold">user1</p><p className="font-light text-sm text-gray-400">Followed by user2 + 6 more</p></div></div><p className="font-semibold text-blue-400">Follow</p></div>
        <div className="flex justify-between gap-20 items-center py-0.5"><div className="flex  items-center"><img src={user} className="rounded-full w-10 h-10" alt="" /><div className=" pl-4"><p className="font-semibold">user1</p><p className="font-light text-sm text-gray-400">Followed by user2 + 6 more</p></div></div><p className="font-semibold text-blue-400">Follow</p></div>
        <div className="flex justify-between gap-20 items-center py-0.5"><div className="flex items-center"><img src={user} className="rounded-full w-10 h-10" alt="" /><div className=" pl-4"><p className="font-semibold">user1</p><p className="font-light text-sm text-gray-400">Followed by user2 + 6 more</p></div></div><p className="font-semibold text-blue-400">Follow</p></div>
        <div className="flex justify-between gap-20 items-center py-0.5"><div className="flex items-center"><img src={user} className="rounded-full w-10 h-10" alt="" /><div className=" pl-4"><p className="font-semibold">user1</p><p className="font-light text-sm text-gray-400">Followed by user2 + 6 more</p></div></div><p className="font-semibold text-blue-400">Follow</p></div>
    </div>
  )
}

export default Rigthside