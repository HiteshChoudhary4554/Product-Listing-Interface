import { createFileRoute } from '@tanstack/react-router'
import App from '../App'
import Product from '../components/Product.jsx'

export const Route = createFileRoute('/')({
  component: App,
})
