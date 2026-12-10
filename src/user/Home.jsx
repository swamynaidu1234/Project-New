import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      User Home
      <Link to="products">Products</Link>
      <Outlet />
    </div>
  )
}
