import React from 'react'

export default function Footer() {
  return (
    <>
  <div className="container-fluid border-0 rounded-0 bg-dark pt-5 text-center">
  <div className="row">
    <div className="col-12 text-center py-3">
      <p className="mb-0 text-secondary">
        &copy; {new Date().getFullYear()} My Shopping App. All rights reserved.
      </p>
    </div>
  </div>
</div>

    </>
  )
}
