import React from 'react'

const Container2 = ({className, children} ) => {
  return (
    <div className={`max-w-[1450px] mx-auto ${className}`}>
    {children}
</div>
  )
}

export default Container2