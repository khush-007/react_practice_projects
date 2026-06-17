import { useContext } from "react"
import React from 'react'
import UserContext from '../context/UserContext'

function Profile() {

    const {setUser} = useContext(UserContext)

    if(!user)return<div>Please login</div>

    return <div>wellcome {user.username}</div>
}

export default Profile
