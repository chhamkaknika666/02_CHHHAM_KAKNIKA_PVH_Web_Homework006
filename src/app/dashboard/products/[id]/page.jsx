import React from 'react'
import ProductDetail from './ProductDetailComponent'

export default function ProductDetailPage({params}) {
    console.log([params.id])
  return (
    <ProductDetail id={params.id}/>
  )
}
