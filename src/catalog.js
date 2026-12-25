// Sample prices and nutrition are shared with the existing catalogue until the client supplies real labels.
import { PRODUCTS, COATS, rupee, CONTACT } from './data.js'
export { rupee, CONTACT }
const art = {
  cocoa:      ['Midnight Cocoa',    '#f9d7b6', '#260d07', '#713019', [27,20]],
  strawberry: ['Strawberry Cream',  '#ffd3db', '#510716', '#e85773', [30.5,19]],
  kesar:      ['Saffron Pistachio', '#ffebbb', '#303810', '#9baa37', [24,28.5]],
  pure:       ['Pure',              '#bfdcf0', '#092550', '#ffffff', [24]],
  nimbu:      ['Lemon Soda',        '#faf1a7', '#123045', '#fcdb22', [22,18]],
  guava:      ['Guava Chilli',      '#ffb29f', '#491811', '#ed503f', [22,19]],
  khatta:     ['Black Grape',      '#e0cdf2', '#240d3a', '#6c36a8', [24,20]],
  aam:        ['Green Mango',       '#eef3a9', '#123d29', '#b3cc17', [22,23]],
}
export const products = Object.values(PRODUCTS).map((p, i) => ({
  ...p, number: '0'+(i+1),
  flavours: p.flavours.map(({id,coat}) => {
    const [name,paper,ink,dot,widths]=art[id]
    return {id, coat:COATS[coat], name, paper,ink,dot,widths, image:'./static/art/'+id+'.webp'}
  })
}))
export const flavours = new Map(products.flatMap(p=>p.flavours.map(f=>[f.id,{p,f}])))
