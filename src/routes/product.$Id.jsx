import { createFileRoute } from '@tanstack/react-router'
import Product from '../components/Product'

export const Route = createFileRoute('/product/$Id')({
  component: Product,
})
