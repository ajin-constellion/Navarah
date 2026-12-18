import React,{useState,useEffect,useRef,Fragment} from 'react'
import {createRoot,hydrateRoot} from 'react-dom/client'
import './style.css'

const SITE_NAME='Navarah Food Products'
const instagram='https://www.instagram.com/navarahthodupuzha/'
const defaultImage='/catalog/collection_01_flatlay_snack_range.webp'
const PUBLISHED='2026-12-16'
const EDITED='16 December 2026'

const photos=["/catalog/01_jaggery_chips_with_cashews.webp","/catalog/02_rainbow_sugar_balls.webp","/catalog/03_groundnut_jaggery_balls.webp","/catalog/04_maroon_glazed_chips.webp","/catalog/05_red_groundnut_balls.webp","/catalog/06_yellow_orange_sweet_pieces.webp","/catalog/07_red_white_sugar_nests.webp","/catalog/08_dark_millet_balls.webp","/catalog/09_orange_jaggery_balls.webp","/catalog/10_yellow_sev_with_nuts.webp","/catalog/11_reddish_brown_peanut_clusters.webp","/catalog/12_orange_sev.webp","/catalog/13_golden_ring_murukku.webp","/catalog/14_pink_sugar_squares.webp","/catalog/15_colourful_sugar_pieces.webp"]
const spiceStart = photos.length
const spiceNames=['16_cardamom','17_black_pepper','18_cloves','19_cumin']
photos.push(...spiceNames.map(name => '/catalog/' + name + '.webp'))
const heroSpices=spiceNames.map(name => '/catalog/hero_' + name + '.webp')
const names=photos.map(url=>url.split('/').pop().slice(3,-5).replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase()))
const products=names.map(name=>'/product/'+name.toLowerCase().replaceAll(' ','-'))

const productInfo=[
 {
  description:'Crisp, wafer-thin chips coated in rich jaggery and finished with roasted cashew pieces. A moreish sweet snack with the deep caramel flavour of Kerala jaggery.',
  metaTitle:'Jaggery Chips With Cashews | Kerala Jaggery Sweet | Navarah',
  metaDescription:'Wafer-thin jaggery chips with roasted cashews, made in small batches in Thodupuzha, Kerala. See serving ideas and order Navarah sweets on Instagram.',
  category:'Kerala jaggery sweet',
  texture:'Crisp and wafer-thin, with a caramel glaze and crunchy cashew pieces.',
  ingredients:'Chips, jaggery and roasted cashew pieces.',
  overview:'Jaggery chips with cashews are a sweet snack we make in small batches in Thodupuzha. Wafer-thin chips are coated in jaggery and finished with roasted cashew pieces, so every handful mixes the snap of the chip with the soft, nutty bite of cashew. The jaggery brings a dark caramel sweetness that lingers without feeling heavy.',
  serving:'Serve these jaggery chips with tea or filter coffee, or add a few to a festive sweet platter beside groundnut jaggery balls and rainbow sugar balls. They also make an easy sweet to carry to a friend\'s house or keep in a sealed jar for evening cravings.'
 },
 {
  description:'Colourful, bite-sized sugar balls with a crunchy shell and a sweet, melt-in-the-mouth centre. A cheerful treat for children and grown-ups alike.',
  metaTitle:'Rainbow Sugar Balls | Colourful Kerala Sweets | Navarah',
  metaDescription:'Rainbow sugar balls with a crunchy sugar shell and soft centre, made in small batches in Kerala. Browse Navarah sweets and order on Instagram from Thodupuzha.',
  category:'Kerala sugar sweet',
  texture:'Crunchy sugar shell with a sweet, melt-in-the-mouth centre.',
  ingredients:'Assorted colourful sugar-coated sweet balls.',
  alsoKnown:'Also called colourful sugar balls or rainbow mittayi.',
  overview:'Rainbow sugar balls are bite-sized sweets with a crisp sugar shell and a soft, sweet centre. The bright colours make them a favourite with children, while the light crunch and quick melt keep them easy to snack on. We make them in small batches in our Thodupuzha kitchen.',
  serving:'Put a bowl out for guests, tuck a few into festive sweet boxes, or use them to brighten a plate of jaggery sweets and murukku. Their small size makes them easy to portion for parties and children\'s treats.'
 },
 {
  description:'Crunchy roasted groundnuts bound together with wholesome jaggery. A classic Kerala sweet with a nutty, caramel taste in every bite.',
  metaTitle:'Groundnut Jaggery Balls | Kappalandi Mittayi | Navarah',
  metaDescription:'Groundnut jaggery balls, also called kappalandi mittayi, made in small batches in Thodupuzha, Kerala. Nutty, caramel-sweet and easy to order on Instagram.',
  category:'Kerala jaggery sweet',
  texture:'Crunchy roasted groundnuts held together with chewy-crisp jaggery.',
  ingredients:'Roasted groundnuts and jaggery.',
  alsoKnown:'Known as kappalandi mittayi in Malayalam and kadalai mittai in Tamil.',
  overview:'Groundnut jaggery balls are a familiar Kerala sweet, also called kappalandi mittayi or kadalai mittai. Roasted groundnuts are bound with jaggery into bite-sized clusters, giving a nutty crunch and caramel sweetness in every piece. It is the kind of sweet that travels well in a lunch box or snack jar.',
  serving:'Keep them beside your evening tea, add them to a festival sweet tray, or pack a few for a road trip. They pair well with the other jaggery sweets in our range, such as jaggery chips with cashews and orange jaggery balls.'
 },
 {
  description:'Thin chips in a glossy, deep maroon glaze, crisp, sweet and lightly caramelised for a satisfying crunch.',
  metaTitle:'Maroon Glazed Chips | Sweet Kerala Snack | Navarah',
  metaDescription:'Maroon glazed chips with a crisp, caramel-style coating, made in small batches in Thodupuzha, Kerala. A sweet tea-time snack from Navarah Food Products.',
  category:'Kerala sweet snack',
  texture:'Thin, crisp and glossy with a lightly caramelised finish.',
  ingredients:'Thin chips with a sweet caramel-style glaze.',
  overview:'Maroon glazed chips are thin chips in a glossy, deep maroon caramel glaze. The glaze sets crisp and lightly caramelised, giving each chip a sweet crunch. It is a simple sweet snack to keep on the table when guests arrive or to serve with tea.',
  serving:'Serve with tea or coffee, mix into a festive sweet plate, or keep a jar on the counter for a quick sweet bite. The dark glaze makes them stand out beside paler chips and sugar sweets.'
 },
 {
  description:'Roasted groundnut clusters in a bright red sugar coating. Crunchy, nutty and perfectly poppable.',
  metaTitle:'Red Groundnut Balls | Peanut Sweet Snack | Navarah',
  metaDescription:'Red groundnut balls with a crunchy sugar coating, made in small batches in Kerala. Order Navarah peanut sweets on Instagram from Thodupuzha.',
  category:'Kerala sugar sweet',
  texture:'Crisp sugar shell around crunchy roasted groundnuts.',
  ingredients:'Roasted groundnuts with a red sugar coating.',
  overview:'Red groundnut balls are roasted groundnut clusters in a bright red sugar coating. The sugar shell gives a crisp first bite, followed by the nutty taste of roasted groundnuts. Their colour makes them a cheerful addition to sweet platters and festival boxes.',
  serving:'Set them out with other sweets for Onam, Vishu, Diwali or a family gathering, or keep them for tea-time. They are easy to share from a bowl and travel well in small containers.'
 },
 {
  description:'Sunny yellow and orange sweet pieces with a smooth, sugary finish. A colourful festive sweet to share.',
  metaTitle:'Yellow & Orange Sweet Pieces | Kerala Sweets | Navarah',
  metaDescription:'Yellow and orange sweet pieces with a smooth sugary finish, made in Thodupuzha, Kerala. A colourful festive sweet from Navarah Food Products.',
  category:'Kerala sugar sweet',
  texture:'Smooth, sugary finish with a sweet, firm bite.',
  ingredients:'Assorted yellow and orange sugar sweets.',
  overview:'Yellow and orange sweet pieces are small sugary sweets with a smooth, colourful finish. They bring a sunny touch to a sweet bowl and are easy to mix with other sugar sweets such as rainbow balls and pink squares.',
  serving:'Add them to festive sweet boxes, children\'s party bowls, or a mixed plate for guests. Their bright colours work well alongside jaggery sweets and crisp savouries.'
 },
 {
  description:'Delicate nest-shaped sweets in red and white with a crisp sugar exterior. Eye-catching on any festive sweet platter.',
  metaTitle:'Red & White Sugar Nests | Festive Kerala Sweets | Navarah',
  metaDescription:'Red and white sugar nests with a crisp sugar exterior, made in Kerala for festive sweet platters and gift boxes. Order Navarah sweets on Instagram.',
  category:'Kerala sugar sweet',
  texture:'Delicate, crisp sugar exterior.',
  ingredients:'Sugar sweets in red and white nest shapes.',
  overview:'Red and white sugar nests are delicate, nest-shaped sweets with a thin, crisp sugar exterior. They are as much a visual treat as a sweet one and look at home on a festive platter or in a gift box.',
  serving:'Arrange them on a sweet tray for a celebration, tuck them into festive gift boxes, or serve a few with tea. Their shape makes a nice contrast to round balls and flat chips.'
 },
 {
  description:'Wholesome millet balls with an earthy, roasted flavour and a light sweetness. A traditional-style snack in a satisfying bite.',
  metaTitle:'Dark Millet Balls | Traditional Kerala Sweet | Navarah',
  metaDescription:'Dark millet balls with an earthy roasted flavour and light sweetness, made in Thodupuzha, Kerala. A traditional-style Navarah sweet available via Instagram.',
  category:'Kerala millet sweet',
  texture:'Firm, lightly crunchy roasted millet bite.',
  ingredients:'Millet balls with a light sweetness.',
  overview:'Dark millet balls are bite-sized sweets with an earthy, roasted millet flavour and a light sweetness. They offer a change from richer jaggery and sugar sweets and are a good pick for a snack bowl with tea.',
  serving:'Serve them as a simple tea-time sweet, add them to a mixed sweet plate, or keep a box for guests who enjoy a lighter sweet. Their roasted flavour also pairs nicely with strong tea or black coffee.'
 },
 {
  description:'Golden-orange jaggery sweets with a smooth, rich sweetness and a gentle crunch.',
  metaTitle:'Orange Jaggery Balls | Kerala Jaggery Sweets | Navarah',
  metaDescription:'Orange jaggery balls with rich jaggery sweetness and a gentle crunch, made in small batches in Thodupuzha, Kerala. Order Navarah sweets on Instagram.',
  category:'Kerala jaggery sweet',
  texture:'Smooth jaggery sweetness with a gentle crunch.',
  ingredients:'Jaggery-based sweet balls.',
  overview:'Orange jaggery balls are golden-orange sweets with the smooth, deep sweetness of jaggery and a gentle crunch. They are a simple traditional-style sweet to keep on hand for tea time or festive sharing.',
  serving:'Pair them with groundnut jaggery balls and murukku for an evening snack plate, or include them in a jaggery sweets assortment for festivals and gifting.'
 },
 {
  description:'Fine, crisp yellow sev tossed with crunchy nuts and a savoury seasoning. The perfect tea-time nibble.',
  metaTitle:'Yellow Sev With Nuts | Kerala Savoury Snack | Navarah',
  metaDescription:'Yellow sev with nuts, a crisp Kerala-style savoury snack tossed with crunchy nuts and seasoning. Made in Thodupuzha and available to order via Instagram.',
  category:'Kerala savoury snack',
  texture:'Fine, crisp sev with crunchy nut pieces.',
  ingredients:'Fine yellow sev, crunchy nuts and savoury seasoning.',
  overview:'Yellow sev with nuts is a crisp savoury made from fine yellow sev tossed with crunchy nuts and a savoury seasoning. It is light, easy to eat by the handful and made for tea-time.',
  serving:'Serve it straight from the packet with tea, use it as a topping for chaat or upma, or mix it with other namkeen for a party bowl. Keep it in an airtight jar once opened to protect the crunch.'
 },
 {
  description:'Roasted peanuts set in crisp reddish-brown sugar clusters, crunchy, nutty and lightly sweet.',
  metaTitle:'Reddish Brown Peanut Clusters | Kerala Peanut Sweet | Navarah',
  metaDescription:'Reddish-brown peanut clusters made with roasted peanuts in a crisp sugar coating. A crunchy Kerala sweet snack from Navarah Food Products in Thodupuzha.',
  category:'Kerala sugar sweet',
  texture:'Crisp sugar clusters with whole roasted peanuts.',
  ingredients:'Roasted peanuts and sugar.',
  overview:'Reddish-brown peanut clusters are roasted peanuts set in crisp sugar clusters. They are nutty, lightly sweet and easy to snack on, with a crunch that holds up well in a lunch box or snack jar.',
  serving:'Serve them with tea, add a handful to a festive sweet bowl, or carry them as a travel snack. They also make a simple topping for ice cream or kheer if you want a little crunch.'
 },
 {
  description:'Fine, crisp orange sev with a savoury-spiced kick. Enjoy it straight from the pack or as a crunchy topping.',
  metaTitle:'Orange Sev | Crisp Kerala Savoury Snack | Navarah',
  metaDescription:'Orange sev, fine and crisp with a savoury-spiced kick. Made in small batches in Thodupuzha, Kerala and available to order on Instagram.',
  category:'Kerala savoury snack',
  texture:'Fine, crisp strands with a savoury kick.',
  ingredients:'Fine orange sev with savoury seasoning.',
  overview:'Orange sev is fine, crisp sev with a savoury-spiced kick and a bright orange colour. It is a straightforward tea-time nibble that can be eaten on its own or used to add crunch to other dishes.',
  serving:'Eat it by the handful with tea or coffee, sprinkle it over poha, upma or chaat, or add it to a homemade mixture with peanuts and murukku. Store in an airtight container after opening.'
 },
 {
  description:'Golden, ring-shaped murukku with a crisp bite and classic savoury flavour, a tea-time favourite made in small batches.',
  metaTitle:'Golden Ring Murukku | Kerala Murukku | Navarah',
  metaDescription:'Golden ring murukku with a crisp bite and classic savoury flavour, made in small batches in Thodupuzha, Kerala. Order Navarah snacks on Instagram.',
  category:'Kerala savoury snack',
  texture:'Crisp and crunchy ring with a classic savoury bite.',
  ingredients:'Murukku made to a traditional-style savoury recipe.',
  alsoKnown:'Murukku is also called chakli in some parts of India.',
  overview:'Golden ring murukku is a crisp, ring-shaped savoury with the classic flavour of Kerala murukku. Each piece has a light crunch and comes in a shape that is easy to share and snack on. It is made in small batches in our Thodupuzha kitchen.',
  serving:'Serve murukku with tea, add it to a festival snack box, or arrange it on a plate with sev and sweets for guests. It also makes a good travel or lunch-box snack when packed in an airtight container.'
 },
 {
  description:'Pink sugar squares with a crisp, sugary coating and a sweet, crumbly centre.',
  metaTitle:'Pink Sugar Squares | Colourful Kerala Sweets | Navarah',
  metaDescription:'Pink sugar squares with a crisp coating and sweet crumbly centre, made in Kerala. A colourful festive sweet from Navarah Food Products, Thodupuzha.',
  category:'Kerala sugar sweet',
  texture:'Crisp sugar coating with a crumbly sweet centre.',
  ingredients:'Pink sugar-coated sweet squares.',
  overview:'Pink sugar squares are small, bright sweets with a crisp sugar coating and a sweet, crumbly centre. Their neat square shape makes them easy to arrange on a sweet platter or pack into gift boxes.',
  serving:'Add them to a festive sweet tray with sugar nests, colourful pieces and jaggery sweets, or keep them on hand for tea-time visitors. Children especially enjoy their bright colour and crumbly bite.'
 },
 {
  description:'An assortment of colourful sugar pieces, bright, sweet and fun to share.',
  metaTitle:'Colourful Sugar Pieces | Kerala Sugar Sweets | Navarah',
  metaDescription:'Colourful sugar pieces, an assortment of bright bite-sized sweets made in small batches in Thodupuzha, Kerala. Order Navarah sweets on Instagram.',
  category:'Kerala sugar sweet',
  texture:'Firm, crunchy sugar sweets in mixed colours.',
  ingredients:'Assorted colourful sugar sweets.',
  overview:'Colourful sugar pieces are an assortment of bright, bite-sized sweets. They bring a cheerful mix of colours and a sweet crunch to any sweet bowl, making them easy to serve at parties, festivals and family gatherings.',
  serving:'Set out a bowl for guests, mix them with other sugar sweets in a festive box, or use them to decorate a dessert plate. Their small, shareable size suits children\'s parties and casual tea-time treats.'
 },
 {
  description:'Whole green cardamom pods with a fresh, aromatic fragrance. Perfect for chai, biryani, sweets and festive baking.',
  metaTitle:'Cardamom | Whole Green Elaichi from Kerala | Navarah',
  metaDescription:'Whole green cardamom pods with a fresh, aromatic fragrance, available from Navarah Food Products in Thodupuzha, Kerala. Order through Instagram.',
  category:'Whole spice',
  texture:'Firm pods with a fresh, aromatic fragrance.',
  ingredients:'Whole green cardamom pods.',
  alsoKnown:'Known as elaichi in Hindi and elakkaya in Malayalam.',
  overview:'Whole green cardamom pods have a fresh, sweet-aromatic fragrance. Keeping cardamom whole helps preserve that aroma until you are ready to crush or open the pods. A small pod goes a long way in chai, biryani, sweets and festive baking.',
  serving:'Crush a pod into chai or coffee, add whole pods to biryani and pulao, or use them in payasam, cakes and spice blends. For the strongest aroma, crush the pods just before cooking.'
 },
 {
  description:'Whole black peppercorns with a bold, warming heat. A kitchen essential for rasam, curries and marinades.',
  metaTitle:'Black Pepper | Whole Kali Mirch from Kerala | Navarah',
  metaDescription:'Whole black peppercorns with a bold, warming heat for rasam, curries and marinades. Available from Navarah Food Products in Thodupuzha, Kerala.',
  category:'Whole spice',
  texture:'Whole, wrinkled peppercorns with a bold, warming heat.',
  ingredients:'Whole black peppercorns.',
  alsoKnown:'Known as kali mirch in Hindi and kurumulaku in Malayalam.',
  overview:'Whole black peppercorns bring a bold, warming heat to everyday Kerala dishes. Keeping them whole helps hold their oils and aroma, and you can crush or grind only what you need. It is a kitchen staple for rasam, curries, marinades and spice mixes.',
  serving:'Crush peppercorns for rasam or pepper chicken, grind them fresh for marinades, or add a few whole peppercorns to soups and stews. A pepper mill set at the table is the simplest way to use them.'
 },
 {
  description:'Whole dried cloves with a rich, sweet-spicy aroma. Ideal for garam masala, biryani and warm drinks.',
  metaTitle:'Cloves | Whole Laung from Kerala | Navarah',
  metaDescription:'Whole dried cloves with a sweet-spicy aroma for biryani, garam masala and warm drinks. Order Navarah whole spices from Thodupuzha, Kerala, on Instagram.',
  category:'Whole spice',
  texture:'Whole, aromatic buds with a sweet-spicy warmth.',
  ingredients:'Whole dried cloves.',
  alsoKnown:'Known as laung in Hindi and grambu in Malayalam.',
  overview:'Whole dried cloves have a rich, sweet-spicy aroma with a concentrated warmth. A few cloves are enough to perfume a pot of biryani, a batch of garam masala or a mug of spiced tea.',
  serving:'Add cloves to biryani, curries and gravies, or include them in homemade garam masala. They also work in warm drinks such as spiced tea or milk, and in sweet dishes like payasam.'
 },
 {
  description:'Whole cumin seeds with an earthy, nutty fragrance. A staple for tempering dals, curries and spice blends.',
  metaTitle:'Cumin Seeds | Whole Jeera from Kerala | Navarah',
  metaDescription:'Whole cumin seeds with an earthy, nutty fragrance for tempering dals, curries and spice blends. Available from Navarah Food Products, Thodupuzha, Kerala.',
  category:'Whole spice',
  texture:'Small, ridged seeds with an earthy, nutty aroma.',
  ingredients:'Whole cumin seeds.',
  alsoKnown:'Known as jeera in Hindi and jeerakam in Malayalam.',
  overview:'Whole cumin seeds have an earthy, nutty fragrance and a warm taste that deepens when tempered in hot oil. They are a staple for the tempering that starts many Kerala dals, curries and stir-fries.',
  serving:'Temper cumin seeds in hot oil before adding onions or dal, dry-roast them for spice blends, or sprinkle them over raita. Keep them whole until cooking so the aroma stays fresh.'
 }
]
const relatedMap=[
 [2,3,8],[5,13,14],[0,8,10],[0,4,2],[2,10,13],[1,6,14],[1,5,13],[2,8,14],[0,2,7],[11,12,10],[2,4,9],[9,12,10],[9,11,10],[1,5,14],[1,5,13],[16,17,18],[15,17,18],[15,16,18],[15,16,17]
]
const categoryOf=index=>index>=spiceStart?'Whole spices':(productInfo[index].category==='Kerala savoury snack'?'Savoury snacks':'Sweets & savouries')
const isSavoury=index=>productInfo[index].category==='Kerala savoury snack'
const altText=index=>`${names[index]} from Navarah Food Products, ${index>=spiceStart?'whole spice packed in Thodupuzha, Kerala':(isSavoury(index)?'savoury snack made in Thodupuzha, Kerala':'Kerala sweet made in small batches in Thodupuzha, Kerala')}`

const guidePages={
 '/guides/kerala-sweets-guide':{
  crumb:'Kerala Sweets Guide',
  topic:'Sweets',
  cardTitle:'A guide to traditional Kerala sweets',
  summary:'Jaggery sweets, groundnut mittayi, colourful sugar treats and how to serve and store them.',
  heading:'A guide to traditional Kerala sweets',
  title:'Kerala Sweets Guide: Jaggery, Mittayi & Festival Treats',
  metaDescription:'A practical guide to traditional Kerala sweets: jaggery chips, kappalandi mittayi, sugar sweets and how to serve and store them for festivals and tea time.',
  image:'/catalog/collection_02_flatlay_golden_snacks.webp',
  intro:[
   'Kerala sweets are not all the same shade of sweet. Some get their depth from jaggery, some from roasted groundnuts, and some are simply crisp sugar with a bright colour. This guide covers the sweets we make at Navarah in Thodupuzha, how they taste, and how to serve them.',
   'If you are putting together a sweet plate for tea, a festival or a gift box, start with the texture you want and work from there.'
  ],
  sections:[
   {h2:'Jaggery: the deep sweetness behind many Kerala sweets',body:[
    'Jaggery is a traditional unrefined sweetener used across Kerala, made from sugarcane or palm sap. It brings a dark, caramel-like sweetness that sits well with nuts, chips and roasted flavours. In our range, you can taste it in [jaggery chips with cashews](/product/jaggery-chips-with-cashews), [groundnut jaggery balls](/product/groundnut-jaggery-balls) and [orange jaggery balls](/product/orange-jaggery-balls).',
    'Jaggery sweets are a good choice when you want something that feels festive without relying on bright colours. They also sit naturally next to a cup of tea or filter coffee.'
   ]},
   {h2:'Groundnut sweets and kappalandi mittayi',body:[
    'Groundnuts are one of the most familiar ingredients in Kerala sweet-making. Roasted peanuts give crunch and a savoury edge that balances the sweetness around them. When jaggery is used to bind them, you get [groundnut jaggery balls](/product/groundnut-jaggery-balls), known in Malayalam as kappalandi mittayi and in Tamil as kadalai mittai.',
    'Other peanut sweets in our kitchen take a different route. [Reddish brown peanut clusters](/product/reddish-brown-peanut-clusters) use a crisp sugar coating around roasted peanuts, while [red groundnut balls](/product/red-groundnut-balls) have a brighter sugar shell. All three are easy to share from a bowl and travel well in a snack box.'
   ]},
   {h2:'Sugar sweets, colour and childhood mittayi',body:[
    'For many Malayalis, the word mittayi brings back memories of small village shops and glass jars. The sweets were simple: sugar, colour and crunch, bought with whatever pocket money was left after school. Our sugar sweets carry a little of that spirit.',
    'Try [rainbow sugar balls](/product/rainbow-sugar-balls) for a crisp shell and soft centre, [red and white sugar nests](/product/red-white-sugar-nests) for a festive shape, or [pink sugar squares](/product/pink-sugar-squares) and [colourful sugar pieces](/product/colourful-sugar-pieces) when you want to add colour to a sweet platter.'
   ]},
   {h2:'Millet and lighter options',body:[
    'Not every sweet needs to be rich. [Dark millet balls](/product/dark-millet-balls) have an earthy, roasted flavour and a light sweetness, which makes them a quieter addition to a tea-time bowl. [Maroon glazed chips](/product/maroon-glazed-chips) offer a thin, crisp alternative when you want a small sweet bite.'
   ]},
   {h2:'How to serve Kerala sweets',body:[
    'A good sweet plate mixes textures. Put something nutty next to something crisp, and add a bright sugar sweet for colour. Jaggery chips, groundnut balls, murukku and a few rainbow sugar balls make a simple plate for guests.',
    'For festivals such as Onam, Vishu and Diwali, sweets are often packed into boxes. Our [festive gifting guide](/guides/kerala-festive-gifting) explains how to plan a mix for family, shops or events. If you are looking for the whole range, browse [Kerala sweets and savouries](/kerala-sweets-savouries).'
   ]},
   {h2:'Storing sweets at home',body:[
    'Keep sweets in an airtight container in a cool, dry place. Jaggery-coated sweets can soften in humid weather, so make sure the lid is closed properly after serving. Sugar-coated sweets and chips should also be kept away from moisture so they stay crisp.'
   ]},
   {h2:'Ordering Navarah sweets',body:[
    'We make our sweets in small batches in Thodupuzha, Idukki district. Orders, availability and delivery are confirmed through Instagram direct messages at @navarahthodupuzha. If you are planning a bulk or festive order, send us the occasion, quantity and delivery location, and we will help you put it together. You can also read our [frequently asked questions](/faq) before you message.'
   ]}
  ]
 },
 '/guides/kerala-tea-time-snacks':{
  crumb:'Kerala Tea-Time Snacks',
  topic:'Tea-time',
  cardTitle:'Kerala tea-time snacks: murukku, sev and crunchy nibbles',
  summary:'Murukku, sev and crunchy peanut snacks for the evening tea table, with simple serving ideas.',
  heading:'Kerala tea-time snacks: murukku, sev and crunchy nibbles',
  title:'Kerala Tea-Time Snacks: Murukku, Sev & Crunchy Nibbles',
  metaDescription:'Meet the crunchy side of a Kerala tea-time table: ring murukku, orange sev, sev with nuts and peanut clusters, plus serving ideas and storage tips.',
  image:'/catalog/collection_03_flatlay_orange_yellow_sev.webp',
  intro:[
   'In many Kerala homes, the evening tea glass comes with something crisp on the side. It might be a ring of murukku, a handful of sev, or a small bowl of peanuts and jaggery. The snack is rarely complicated, but it has to be fresh and crunchy.',
   'Here is a closer look at the savouries and crunchy nibbles we make in Thodupuzha, and how to put them together for tea.'
  ],
  sections:[
   {h2:'Murukku, the crisp ring on the tea table',body:[
    'Murukku is a savoury snack shaped into spirals, rings or small coils and fried until crisp. Across India it is also called chakli or chakuli. Our [golden ring murukku](/product/golden-ring-murukku) is made in small batches in Thodupuzha and has a clean, savoury crunch that suits tea or coffee.',
    'It is a regular at festivals and family gatherings, but it also belongs on an ordinary weekday tea table. A ring or two is enough to wake up a cup of tea.'
   ]},
   {h2:'Sev: fine strands, big crunch',body:[
    'Sev is made from fine strands of savoury dough and seasoned to taste. [Orange sev](/product/orange-sev) has a bright colour and a savoury-spiced kick, while [yellow sev with nuts](/product/yellow-sev-with-nuts) adds crunchy nuts to the mix. Eat either one by the handful, or use it as a topping for poha, upma, chaat or a bowl of mixture.'
   ]},
   {h2:'Sweet-crunchy snacks for the same table',body:[
    'Not every tea-time snack has to be savoury. [Reddish brown peanut clusters](/product/reddish-brown-peanut-clusters) and [red groundnut balls](/product/red-groundnut-balls) bring a nutty sugar crunch, while [groundnut jaggery balls](/product/groundnut-jaggery-balls) are chewier and deeper in flavour. A small bowl of [jaggery chips with cashews](/product/jaggery-chips-with-cashews) rounds out the table for anyone who wants something sweeter.'
   ]},
   {h2:'Building a tea-time plate',body:[
    'A simple plate for four people can hold one bowl of murukku, one bowl of sev and a small bowl of sweet-crunchy peanuts, with jaggery chips or sugar sweets on the side. For festivals or guests, add a second savoury such as [yellow sev with nuts](/product/yellow-sev-with-nuts) and a jaggery sweet such as [groundnut jaggery balls](/product/groundnut-jaggery-balls).'
   ]},
   {h2:'What to drink with it',body:[
    'Strong tea made with milk and cardamom, or filter coffee, is the usual companion. If you want to make the tea more aromatic, crush a [cardamom pod](/product/cardamom) into the pot just before it boils. A glass of buttermilk also works well with murukku and sev.'
   ]},
   {h2:'Keeping the crunch',body:[
    'Sev, murukku and chips soften quickly when they meet moisture from the air. Keep them in an airtight container in a cool, dry place, and use a dry spoon when serving. Once a packet is open, close it tightly after every handful. Small-batch packing helps, but storage at home matters too.'
   ]},
   {h2:'Ordering tea-time snacks',body:[
    'You can browse the full [Kerala sweets and savouries collection](/kerala-sweets-savouries) or read our [Kerala sweets guide](/guides/kerala-sweets-guide) for the sweeter side of the table. To order, message @navarahthodupuzha on Instagram with the items you would like. Bulk and festive orders are covered in our [gifting guide](/guides/kerala-festive-gifting).'
   ]}
  ]
 },
 '/guides/kerala-whole-spices':{
  crumb:'Kerala Whole Spices Guide',
  topic:'Spices',
  cardTitle:'A guide to whole spices in the Kerala kitchen',
  summary:'How to use and store whole cardamom, black pepper, cloves and cumin in Kerala cooking.',
  heading:'A guide to whole spices in the Kerala kitchen',
  title:'Kerala Whole Spices Guide: Cardamom, Pepper, Cloves & Cumin',
  metaDescription:'How to use and store whole cardamom, black pepper, cloves and cumin in Kerala cooking, from chai and biryani to rasam, garam masala and dal tempering.',
  image:defaultImage,
  intro:[
   'Whole spices do much of the quiet work in Kerala cooking. A cardamom pod in payasam, peppercorns crushed into rasam, cloves in biryani, cumin cracking in hot oil: each one adds aroma before it adds heat.',
   'Our whole spice range in Thodupuzha covers four everyday essentials. This guide explains what each one brings to a dish and how to store it well.'
  ],
  sections:[
   {h2:'Why keep spices whole?',body:[
    'Whole spices hold their natural oils and aroma better than ground spices, which lose fragrance faster once the protective outer layer is broken. That is why many Kerala kitchens keep cardamom, pepper, cloves and cumin whole and crush or grind only what a dish needs. It takes a few extra seconds at the stove, but the smell is worth it.'
   ]},
   {h2:'Cardamom (elaichi, elakkaya)',body:[
    'Green cardamom pods have a fresh, sweet fragrance that works in both sweet and savoury dishes. Crush a pod into chai, add whole pods to biryani or pulao, or use them in payasam, cakes and festive baking. Cardamom is also one of the crops associated with Kerala\'s high ranges, including Idukki district. Our [whole green cardamom](/product/cardamom) is packed with the pods intact.'
   ]},
   {h2:'Black pepper (kali mirch, kurumulaku)',body:[
    'Black pepper is the warming heat behind many Kerala dishes. Kerala\'s Malabar coast has been known for pepper for centuries, and it remains a kitchen staple. Use crushed or freshly ground [black pepper](/product/black-pepper) in rasam, pepper chicken, marinades and soups, or keep whole peppercorns in a mill for the table. Grinding just before cooking preserves more of the aroma.'
   ]},
   {h2:'Cloves (laung, grambu)',body:[
    'Cloves are dried flower buds with a strong, sweet-spicy warmth. A few go a long way. Add [whole cloves](/product/cloves) to biryani, curries and gravies, include them in homemade garam masala, or simmer them in spiced tea or warm milk. Because the flavour is concentrated, start with less and taste before adding more.'
   ]},
   {h2:'Cumin (jeera, jeerakam)',body:[
    'Cumin seeds have an earthy, nutty fragrance that deepens when heated. In Kerala cooking they are often tempered in hot oil at the start of a dal or curry, or dry-roasted for spice blends. [Whole cumin](/product/cumin) also works in raita, pickles and some rice dishes. Keep the seeds whole until you are ready to temper or grind them.'
   ]},
   {h2:'A simple spice shelf for everyday Kerala cooking',body:[
    'You do not need a long list of spices to cover most everyday dishes. Cardamom for chai and payasam, black pepper for rasam and marinades, cloves for biryani and garam masala, and cumin for tempering dals and curries cover a lot of ground. Add one or two at a time and notice how the aroma changes.'
   ]},
   {h2:'Storing whole spices',body:[
    'Keep whole spices in airtight containers in a cool, dry place, away from direct sunlight and the steam of the stove. Buy quantities you will use within a reasonable time, and keep a small jar near the stove while refilling it from the main pack. Whole spices last longer than ground, but their aroma still fades slowly, so it helps to label the container with the date you opened it.'
   ]},
   {h2:'Ordering whole spices from Navarah',body:[
    'Our whole cardamom, black pepper, cloves and cumin are available from our kitchen in Thodupuzha, Kerala. To order, message @navarahthodupuzha on Instagram with the items and quantities you need. For bulk or shop orders, see our [festive and bulk order guide](/guides/kerala-festive-gifting) or browse [all whole spices](/kerala-whole-spices).'
   ]}
  ]
 },
 '/guides/kerala-festive-gifting':{
  crumb:'Festive Gifting & Bulk Orders',
  topic:'Gifting',
  cardTitle:'Kerala festive gift boxes and bulk orders',
  summary:'A practical way to plan Kerala sweet and spice boxes for festivals, events, shops and offices.',
  heading:'Kerala festive gift boxes and bulk orders: a simple planning guide',
  title:'Kerala Festive Gift Boxes & Bulk Orders for Onam, Vishu & Diwali',
  metaDescription:'Plan Kerala sweet and spice gift boxes for Onam, Vishu, Diwali or corporate gifting. How to choose a mix, plan quantities and place bulk orders with Navarah.',
  image:defaultImage,
  intro:[
   'A festive box from Kerala works best when it has a mix of textures and flavours: something sweet with jaggery, something crisp and savoury, and perhaps a pack of whole spices to take into the kitchen.',
   'We put together custom festive and bulk orders through Instagram. This guide is here to make planning one easier, whether you need a few boxes for family or a larger order for a shop, office or celebration.'
  ],
  sections:[
   {h2:'Start with the occasion',body:[
    'The festival or event shapes what goes into the box. Onam tables often have payasam and a spread of sweets and snacks, so a mix of jaggery sweets, murukku and sugar sweets fits well. Vishu and Diwali boxes usually lean towards bright sweets and crunchy savouries. Weddings, housewarmings and office gifting call for neat, shareable packs that travel well. For shops, a focused selection of sweets and savouries is usually easier to manage than a very wide range.'
   ]},
   {h2:'Build a balanced box',body:[
    'A useful rule is to include two or three sweets, one or two savouries, and a spice pack if the box is for a kitchen. Here are a few combinations from our range:'
   ],list:[
    'Jaggery and nut mix: [jaggery chips with cashews](/product/jaggery-chips-with-cashews), [groundnut jaggery balls](/product/groundnut-jaggery-balls) and [reddish brown peanut clusters](/product/reddish-brown-peanut-clusters).',
    'Tea-time box: [golden ring murukku](/product/golden-ring-murukku), [orange sev](/product/orange-sev) and [yellow sev with nuts](/product/yellow-sev-with-nuts).',
    'Colourful festive mix: [rainbow sugar balls](/product/rainbow-sugar-balls), [red and white sugar nests](/product/red-white-sugar-nests), [pink sugar squares](/product/pink-sugar-squares) and a savoury such as [golden ring murukku](/product/golden-ring-murukku).',
    'Kitchen gift: [cardamom](/product/cardamom), [black pepper](/product/black-pepper), [cloves](/product/cloves) and [cumin](/product/cumin).'
   ]},
   {h2:'Plan quantities without guesswork',body:[
    'For family boxes, think about how many people will share each box and how long the sweets should last. A box with a few sweets and one savoury per person is usually enough for a gift, while a party tray needs more. Message us with your guest count and the occasion, and we can suggest a sensible quantity. For shops and events, tell us the number of boxes or approximate weight you need.'
   ]},
   {h2:'Allergens and freshness',body:[
    'Our sweets, savouries and spices are prepared in small batches, so they reach you fresh. Because everything is made in a kitchen that handles nuts, milk, sesame and other common allergens, please tell us about any allergies before you order. If you are distributing boxes to others, it helps to share allergen information with them too.'
   ]},
   {h2:'How to place a festive or bulk order',body:[
    'All orders are confirmed through Instagram direct messages. Send us a note at @navarahthodupuzha with the details below and we will take it from there:'
   ],list:[
    'The occasion and the date you need the order.',
    'The products and approximate quantities you have in mind.',
    'The delivery location and any budget you want to work within.',
    'Any allergy information for the people receiving the boxes.',
    'We will confirm availability, price and delivery options with you on Instagram before the order is finalised.'
   ]},
   {h2:'Delivery and location',body:[
    'We are based in Thodupuzha, Idukki district, Kerala. Local delivery and shipping options depend on your location and the size of the order, so we confirm them on Instagram before accepting an order. If you are in or near Thodupuzha, mention that when you message us. You can also find our contact details on the [contact page](/contact).'
   ]},
   {h2:'Plan ahead for festival season',body:[
    'Festival weeks are busy in any small kitchen. Send your enquiry early so there is time to prepare the sweets and savouries and arrange delivery. If you are ordering for a specific date, include it in your first message. For smaller orders or a first taste, browse [Kerala sweets and savouries](/kerala-sweets-savouries) and [whole spices](/kerala-whole-spices). Our [FAQ page](/faq) answers common questions about ordering, storage and allergens.'
   ]}
  ]
 }
}
const guidePaths=Object.keys(guidePages)

const staticPages={
 '/':{title:'Navarah Food Products | Kerala Sweets, Savouries & Whole Spices',description:'Traditional Kerala sweets, crunchy savouries and whole cardamom, pepper, cloves and cumin, made in small batches in Thodupuzha. Order on Instagram.',image:defaultImage,schemaType:'WebSite'},
 '/shop-all':{crumb:'Products',heading:'Shop Kerala sweets, savouries and whole spices',title:'Shop Kerala Sweets, Savouries & Whole Spices | Navarah',description:'Browse Navarah Food Products from Thodupuzha: Kerala sweets, crunchy savouries, sugar treats and whole spices including cardamom, pepper, cloves and cumin.',image:defaultImage,schemaType:'CollectionPage',collection:'all'},
 '/kerala-sweets-savouries':{crumb:'Kerala Sweets & Savouries',parents:[{name:'Products',path:'/shop-all'}],heading:'Kerala sweets and savouries from Thodupuzha',title:'Kerala Sweets & Savouries Online | Navarah Food Products',description:'Explore Navarah Kerala sweets and savouries from Thodupuzha: jaggery chips, groundnut mittayi, murukku, sev and colourful sugar treats. Order on Instagram.',image:defaultImage,schemaType:'CollectionPage',collection:'sweets'},
 '/kerala-whole-spices':{crumb:'Whole Spices',parents:[{name:'Products',path:'/shop-all'}],heading:'Whole spices for the Kerala kitchen',title:'Whole Spices from Kerala | Cardamom, Pepper, Cloves & Cumin',description:'Whole green cardamom, black pepper, cloves and cumin seeds from Navarah Food Products, Thodupuzha, Kerala. See uses, storage tips and order on Instagram.',image:defaultImage,schemaType:'CollectionPage',collection:'spices'},
 '/guides':{crumb:'Guides',heading:'Kerala food guides',title:'Kerala Food Guides: Sweets, Snacks & Spices | Navarah',description:'Read Navarah guides to Kerala sweets, tea-time snacks, whole spices and festive gifting, with serving ideas, storage tips and product suggestions from Thodupuzha.',image:defaultImage,schemaType:'CollectionPage',collection:'guides'},
 '/about':{crumb:'About',heading:'About Navarah Food Products',title:'About Navarah Food Products | Thodupuzha, Kerala',description:'Navarah Food Products is a small-batch kitchen in Thodupuzha, Idukki, making Kerala sweets, savouries and whole spices. Meet our kitchen and range.',image:'/catalog/collection_02_flatlay_golden_snacks.webp',schemaType:'AboutPage'},
 '/contact':{crumb:'Contact',heading:'Contact Navarah Food Products',title:'Contact Navarah Food Products | Order Kerala Sweets on Instagram',description:'Contact Navarah Food Products in Thodupuzha, Kerala. Order Kerala sweets, savouries and whole spices, or ask about bulk and festive boxes, via Instagram DM.',image:'/catalog/collection_03_flatlay_orange_yellow_sev.webp',schemaType:'ContactPage'},
 '/faq':{crumb:'FAQ',heading:'Frequently asked questions',title:'FAQ | Ordering, Delivery & Storage | Navarah Food Products',description:'Answers to common questions about ordering Navarah Kerala sweets, savouries and whole spices: delivery, bulk orders, freshness, storage and allergens.',image:defaultImage,schemaType:'FAQPage'},
 '/privacy':{crumb:'Privacy',heading:'Privacy policy',title:'Privacy Policy | Navarah Food Products',description:'Learn how Navarah Food Products handles information on this website and through Instagram orders and enquiries.',image:defaultImage,schemaType:'WebPage'},
 '/terms':{crumb:'Terms',heading:'Terms of use',title:'Terms of Use | Navarah Food Products',description:'Read the terms of use for the Navarah Food Products website, covering product information, orders, images and intellectual property.',image:defaultImage,schemaType:'WebPage'}
}

const menu={Home:'/',Products:'/shop-all',Guides:'/guides',About:'/about',Contact:'/contact',FAQ:'/faq',Instagram:instagram}
const legal={Privacy:'/privacy',Terms:'/terms'}
const path=location.pathname.replace(/\/$/,'')||'/home-01'

const siteOrigin=()=>typeof location!=='undefined'&&typeof location.origin==='string'&&/^https?:\/\//.test(location.origin)?location.origin:''
const absUrl=url=>siteOrigin()?siteOrigin()+url:url
const clip=(text,limit=155)=>text.length<=limit?text:text.slice(0,limit-1).replace(/\s+\S*$/,'')+'…'

function Rich({text}){
 const out=[];let last=0;const re=/\[([^\]]+)\]\(([^)]+)\)/g;let match
 while((match=re.exec(text))){
  if(match.index>last)out.push(text.slice(last,match.index))
  out.push(<a href={match[2]} key={match.index}>{match[1]}</a>)
  last=re.lastIndex
 }
 if(last<text.length)out.push(text.slice(last))
 return <>{out}</>
}

function Brand(){return <img className="brand-logo" src="/navarah-logo.svg" alt="Navarah Food Products"/>}
function Links({extra=false}){return <nav aria-label={extra?'Footer':'Main'}>{Object.entries(extra?{...menu,...legal}:menu).map(([name,url])=><a href={url} key={name}>{name}</a>)}</nav>}
function Browse({label='Browse products',alt=false,href='/shop-all'}){return <a className={'btn'+(alt?' alt':'')} href={href}>{label}</a>}
const igIcon=<svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>
function Enquire({label='Order on Instagram',alt=false}){return <a className={'btn'+(alt?' alt':'')} href={instagram} target="_blank" rel="noopener noreferrer">{label}{igIcon}</a>}
function Photo({index,eager=false}){return <img src={photos[index]} alt={altText(index)} loading={eager?'eager':'lazy'} decoding="async"/>}
function Crumbs({items}){return <nav className="crumbs" aria-label="Breadcrumb">{items.map((item,i)=><Fragment key={item.name}>{i>0&&<span aria-hidden="true">/</span>}{i===items.length-1?<span aria-current="page">{item.name}</span>:<a href={item.path}>{item.name}</a>}</Fragment>)}</nav>}

function ProductCards({indexes}){
 return <div className="grid">{indexes.map(index=><a key={products[index]} href={products[index]} aria-label={`View ${names[index]}`}><Photo index={index}/><h3>{names[index]}</h3></a>)}</div>
}

function ProductGroup({spices = false}) {
 const indexes = spices ? products.map((_,i)=>i).slice(spiceStart) : products.map((_,i)=>i).slice(0, spiceStart)
 return <section className={spices ? 'spices' : ''} id={spices ? 'spices' : 'snacks'}>
   <h2>{spices ? 'Whole spices' : 'Sweets & savouries'}</h2>
   <p className="section-lead">{spices?<Rich text="Whole cardamom, black pepper, cloves and cumin, chosen for everyday Kerala cooking and festive spice blends. Browse the [whole spices collection](/kerala-whole-spices) or read our [whole spices guide](/guides/kerala-whole-spices)."/>:<Rich text="From jaggery-coated chips and groundnut balls to crisp murukku and colourful sugar sweets, our snacks are prepared in small batches in Thodupuzha. Explore the [Kerala sweets and savouries collection](/kerala-sweets-savouries)."/>}</p>
   <ProductCards indexes={indexes}/>
 </section>
}

function Lineup({indexes, title='The collection', lead='Swipe or use the arrows to explore Navarah sweets and savouries.', browseLabel='Browse products', browseHref='/shop-all', className='', children}){
 const [index,setIndex]=useState(0)
 const start=useRef(0)
 const count=indexes.length
 const step=offset=>setIndex(current=>(current+offset+count)%count)
 const active=indexes[index]
 return <section className={className}><h2>{title}</h2><p className="section-lead">{lead}</p><Browse label={browseLabel} href={browseHref}/><div className="wheel" onPointerDown={event=>start.current=event.clientX} onPointerUp={event=>{const delta=event.clientX-start.current;if(Math.abs(delta)>35)step(-Math.sign(delta))}}>
 {indexes.map((photoIndex,pos)=>{const distance=(pos-index+count+Math.floor(count/2))%count-Math.floor(count/2)
 return <div key={photos[photoIndex]} style={{transform:'translate('+distance*90+'%,'+(distance**2*9)+'%) rotate('+(distance*22-5)+'deg)',opacity:Math.abs(distance)>2?0:1,zIndex:4-Math.abs(distance)}}><Photo index={photoIndex}/></div>})}
 <button aria-label="Previous product" onClick={()=>step(-1)}>←</button><button aria-label="Next product" onClick={()=>step(1)}>→</button></div>
 <h3>{names[active]}</h3><div className="cta-row"><a className="btn" href={products[active]}>View product</a><Enquire alt/></div>{children}</section>
}
const sweetIndexes=products.map((_,i)=>i).slice(0,spiceStart)
const spiceIndexes=products.map((_,i)=>i).slice(spiceStart)

function Home(){
 return <><section className="hero">{heroSpices.map((src,n)=><img key={src} className={'chip c'+n} src={src} alt="" loading="eager" decoding="async"/>)}<div className="intro"><span>Thodupuzha, Kerala</span><h1>Kerala Sweets &amp; Spices<strong>Navarah</strong></h1><p className="hero-copy">Traditional Kerala sweets, crunchy savouries and whole spices, handmade in small batches in Thodupuzha.</p><div className="cta-row"><Browse/><Enquire alt/></div></div></section><Lineup indexes={sweetIndexes} lead="Swipe or use the arrows to explore Navarah sweets and savouries."/>
 <Lineup indexes={spiceIndexes} className="spices" title="The spice collection" lead={<Rich text="Whole spices from Kerala, packed in small batches in Thodupuzha: green cardamom, black pepper, cloves and cumin. Swipe through the spice range or browse the [whole spices collection](/kerala-whole-spices)."/>} browseLabel="Browse whole spices" browseHref="/kerala-whole-spices">
  <p className="collection-copy"><Rich text="Navarah whole spices are packed in small batches in Thodupuzha, Idukki district, Kerala. Explore [whole green cardamom](/product/cardamom) (elaichi) for chai, payasam and biryani, [whole black peppercorns](/product/black-pepper) (kurumulaku) for rasam, curries and marinades, [cloves](/product/cloves) (grambu) for biryani and garam masala, and [cumin seeds](/product/cumin) (jeerakam) for tempering dals. Read our [Kerala whole spices guide](/guides/kerala-whole-spices) for uses and storage tips, or message us on Instagram to order whole spices online."/></p>
 </Lineup>
 <section className="red wave"><h2>Sweets &amp; savouries</h2><p className="section-lead"><Rich text="Jaggery sweets, groundnut balls, ring murukku, sev and colourful sugar treats, all made in small batches in our Thodupuzha kitchen. Explore the [Kerala sweets and savouries collection](/kerala-sweets-savouries)."/></p><img className="collection" src="/catalog/collection_01_flatlay_snack_range.webp" alt="Navarah assortment of traditional Kerala sweets and savouries" loading="lazy" decoding="async"/><Browse label="Explore all products"/></section>
 <ProductGroup spices/>
 <section className="highlights"><span className="eyebrow">Why Navarah</span><h2>Made in small batches, the traditional way</h2><p className="section-lead">Navarah Food Products brings together the flavours of a Kerala kitchen: freshly prepared snacks, festive sweets and fragrant whole spices, packed with care in Thodupuzha.</p><div className="info-grid three"><article><h3>Fresh sweets &amp; savouries</h3><p>From jaggery chips and nutty sweets to crisp murukku and sev, our snacks are made in small batches and best enjoyed fresh.</p></article><article><h3>Whole Kerala spices</h3><p>Cardamom, black pepper, cloves and cumin with their natural aroma intact, ready for chai, curries and festive cooking.</p></article><article><h3>Order easily on Instagram</h3><p>Message us at @navarahthodupuzha to check availability, arrange delivery or plan a festive and bulk order.</p></article></div><div className="cta-row"><Browse label="Shop all products"/><a className="btn alt" href="/about">Our story</a><a className="btn alt" href="/guides">Kerala food guides</a></div></section>
 <section className="home-guides"><span className="eyebrow">From the kitchen notebook</span><h2>Kerala food guides</h2><p className="section-lead">Simple guides to Kerala sweets, tea-time snacks, whole spices and festive gifting, written from our kitchen in Thodupuzha.</p><div className="guide-cards">{guidePaths.map(p=>{const guide=guidePages[p];return <article key={p}><span className="eyebrow">{guide.topic}</span><h3><a href={p}>{guide.cardTitle}</a></h3><p>{guide.summary}</p><a className="text-link" href={p}>Read the guide</a></article>})}</div></section>
 </>
}

function Collection({kind}){
 const spices=kind==='spices'
 const indexes=products.map((_,i)=>i).filter(i=>spices?i>=spiceStart:i<spiceStart)
 return <><section className="page shop-head"><Crumbs items={[{name:'Home',path:'/'},{name:'Products',path:'/shop-all'},{name:spices?'Whole Spices':'Kerala Sweets & Savouries'}]}/><span className="eyebrow">{spices?'Whole spices':'Sweets & savouries'}</span><h1>{spices?'Whole spices for the Kerala kitchen':'Kerala sweets and savouries from Thodupuzha'}</h1>
 <p>{spices?'Our whole spice range covers four everyday essentials: green cardamom, black peppercorns, cloves and cumin seeds. We keep them whole so their aroma stays in the jar until you cook, and pack them in Thodupuzha, Kerala.':'Browse our Kerala sweets and savouries: jaggery-coated chips, groundnut jaggery balls, crisp sev, ring murukku and colourful sugar sweets. Everything is made in small batches in our Thodupuzha kitchen.'}</p>
 <p><Rich text={spices?'Read our guide to [whole spices in the Kerala kitchen](/guides/kerala-whole-spices) for cooking and storage ideas, or message us on Instagram to order.':'Not sure where to start? Read our [Kerala sweets guide](/guides/kerala-sweets-guide) or our guide to [Kerala tea-time snacks](/guides/kerala-tea-time-snacks). Orders are confirmed through Instagram direct messages.'}/></p>
 <div className="cta-row"><a className="btn" href="#collection">Browse {spices?'whole spices':'sweets & savouries'}</a><Enquire alt/></div></section>
 <section id="collection" className={spices?'spices':''}><h2>{spices?'Whole spices':'Sweets & savouries'}</h2><p className="section-lead">{spices?'Whole cardamom, black pepper, cloves and cumin, chosen for everyday Kerala cooking and festive spice blends.':'Jaggery sweets, sugar treats, murukku and sev, all prepared in small batches in Thodupuzha, Kerala.'}</p><ProductCards indexes={indexes}/></section>
 <section className="highlights">{spices?<><h2>How to use whole spices</h2><div className="info-grid two"><article><h3>Cardamom for chai &amp; payasam</h3><p>Crush <a href="/product/cardamom">whole green cardamom</a> into chai, or add pods to biryani, payasam and festive baking. Crushing just before cooking gives the strongest aroma.</p></article><article><h3>Black pepper for rasam &amp; curries</h3><p>Crush or grind <a href="/product/black-pepper">whole black peppercorns</a> for rasam, curries and marinades, or keep them in a mill for the table. Grind only what you need.</p></article><article><h3>Cloves for biryani &amp; garam masala</h3><p><a href="/product/cloves">Whole cloves</a> bring a sweet-spicy warmth to biryani, curries and homemade garam masala. A few buds are enough for a whole pot.</p></article><article><h3>Cumin for tempering</h3><p>Temper <a href="/product/cumin">whole cumin seeds</a> in hot oil at the start of dals and curries, or dry-roast them for spice blends. Keep them whole until cooking.</p></article></div><p><Rich text="For more detail, read the [Kerala whole spices guide](/guides/kerala-whole-spices) or go back to [all products](/shop-all)."/></p></>:<><h2>How to choose your sweets</h2><div className="info-grid three"><article><h3>Jaggery sweets</h3><p>Deep caramel flavour and a traditional Kerala taste. Try <a href="/product/jaggery-chips-with-cashews">jaggery chips with cashews</a>, <a href="/product/groundnut-jaggery-balls">groundnut jaggery balls</a> and <a href="/product/orange-jaggery-balls">orange jaggery balls</a>.</p></article><article><h3>Sugar sweets</h3><p>Bright colours and a crisp sugar crunch. Pick from <a href="/product/rainbow-sugar-balls">rainbow sugar balls</a>, <a href="/product/red-white-sugar-nests">red and white sugar nests</a>, <a href="/product/pink-sugar-squares">pink sugar squares</a> and <a href="/product/colourful-sugar-pieces">colourful sugar pieces</a>.</p></article><article><h3>Tea-time savouries</h3><p>Crisp, savoury snacks for evening tea. Browse <a href="/product/golden-ring-murukku">golden ring murukku</a>, <a href="/product/orange-sev">orange sev</a> and <a href="/product/yellow-sev-with-nuts">yellow sev with nuts</a>.</p></article></div><p><Rich text="Planning a festival, shop order or gift box? Our [festive gifting guide](/guides/kerala-festive-gifting) explains how to put an order together. You can also compare the full range on the [products page](/shop-all)."/></p></>}</section>
 <section><h2>Ordering from Navarah</h2><p><Rich text="We are based in Thodupuzha, Idukki district, Kerala. Orders, prices, availability and delivery options are confirmed through Instagram direct messages. Message @navarahthodupuzha with the products and quantities you would like, or see the [contact page](/contact) and [FAQ](/faq) for more details."/></p><div className="cta-row"><Enquire/><a className="btn alt" href="/contact">Contact us</a></div></section></>
}

const screens={
 '/about':About,
 '/contact':Contact,
 '/faq':FAQ,
 '/privacy':Privacy,
 '/terms':Terms
}

function Guide({guide}){
 return <article className="page article"><Crumbs items={[{name:'Home',path:'/'},{name:'Guides',path:'/guides'},{name:guide.crumb}]}/><span className="eyebrow">{guide.topic} guide</span><h1>{guide.heading}</h1><p className="article-meta">By Navarah Food Products, Thodupuzha &middot; Updated {EDITED}</p>
 {guide.intro.map((text,i)=><p key={i}><Rich text={text}/></p>)}
 {guide.sections.map((section,i)=><div className="article-section" key={i}><h2>{section.h2}</h2>{section.body.map((text,j)=><p key={j}><Rich text={text}/></p>)}{section.list&&<ul>{section.list.map((item,j)=><li key={j}><Rich text={item}/></li>)}</ul>}</div>)}
 <div className="article-cta"><h2>Explore the Navarah range</h2><p>Our sweets, savouries and whole spices are made and packed in small batches in Thodupuzha, Kerala. Browse the shop or message us on Instagram to order.</p><div className="cta-row"><Browse label="Browse all products"/><Enquire alt/></div></div>
 <div className="article-links"><h2>More Kerala food guides</h2><ul>{guidePaths.filter(p=>p!==path).map(p=><li key={p}><a href={p}>{guidePages[p].cardTitle}</a></li>)}</ul></div>
 </article>
}

function GuidesHub(){
 return <section className="page"><Crumbs items={[{name:'Home',path:'/'},{name:'Guides'}]}/><span className="eyebrow">From the kitchen notebook</span><h1>Kerala food guides</h1><p>Notes from our Thodupuzha kitchen on Kerala sweets, tea-time snacks, whole spices and festive gifting. Each guide explains what to expect, how to serve or store it, and which Navarah products to try.</p>
 <div className="guide-cards">{guidePaths.map(p=>{const guide=guidePages[p];return <article key={p}><span className="eyebrow">{guide.topic}</span><h2><a href={p}>{guide.cardTitle}</a></h2><p>{guide.summary}</p><a className="text-link" href={p}>Read the guide</a></article>})}</div>
 <div className="cta-row"><Browse label="Browse all products"/><Enquire alt/></div></section>
}

function About(){
 return <section className="page"><Crumbs items={[{name:'Home',path:'/'},{name:'About'}]}/><span className="eyebrow">About Navarah</span><h1>About Navarah Food Products</h1>
 <p>Navarah Food Products is a small-batch kitchen in Thodupuzha, Idukki district, Kerala. We make traditional Kerala sweets, savouries and whole spices the way they were meant to taste: with care, patience and honest ingredients.</p>
 <img className="collection" src="/catalog/collection_02_flatlay_golden_snacks.webp" alt="Navarah golden snack assortment with traditional Kerala sweets and savouries" loading="lazy" decoding="async"/>
 <p><Rich text="Our range includes jaggery sweets such as [jaggery chips with cashews](/product/jaggery-chips-with-cashews) and [groundnut jaggery balls](/product/groundnut-jaggery-balls), crisp savouries such as [golden ring murukku](/product/golden-ring-murukku) and [orange sev](/product/orange-sev), and colourful sugar treats. Alongside them we pack whole [cardamom](/product/cardamom), [black pepper](/product/black-pepper), [cloves](/product/cloves) and [cumin](/product/cumin) for everyday Kerala cooking."/></p>
 <p>Every batch is prepared in small quantities so it reaches you fresh. It is the taste of home, shared with our neighbours in Thodupuzha and now with you through Instagram orders.</p>
 <div className="info-grid three">
  <article><h3>Small-batch kitchen</h3><p>We prepare sweets, savouries and spice packs in small batches so every order reaches you fresh and full of flavour.</p></article>
  <article><h3>Traditional recipes</h3><p>Our range draws on familiar Kerala favourites: jaggery sweets, groundnut balls, murukku and sev, made the way they should be.</p></article>
  <article><h3>Whole spices</h3><p>Everyday essentials like cardamom, black pepper, cloves and cumin, selected to bring aroma and warmth to your kitchen.</p></article>
 </div>
 <div className="article-section"><h2>What we make</h2><p><Rich text="You can browse the full range on the [products page](/shop-all), or go straight to [Kerala sweets and savouries](/kerala-sweets-savouries) and [whole spices](/kerala-whole-spices). Our [Kerala food guides](/guides) cover serving ideas, storage and festive gifting."/></p><p><Rich text="We are based in Thodupuzha, Idukki district, Kerala. Orders, availability and delivery options are confirmed through Instagram direct messages at @navarahthodupuzha. For bulk and festive orders, see our [festive gifting guide](/guides/kerala-festive-gifting)."/></p></div>
 <div className="cta-row"><Browse label="Explore all products"/><Enquire alt/></div></section>
}

function Contact(){
 return <section className="page"><Crumbs items={[{name:'Home',path:'/'},{name:'Contact'}]}/><span className="eyebrow">Contact Navarah</span><h1>Contact Navarah Food Products</h1>
 <p>Orders, bulk enquiries and questions are all handled through our Instagram direct messages. Send us a note and we will get back to you.</p>
 <div className="info-grid three">
  <article><h3>Order on Instagram</h3><p>Message us at <strong>@navarahthodupuzha</strong> to place an order or ask about availability, prices and delivery.</p></article>
  <article><h3>Where we are</h3><p>Navarah Food Products, Thodupuzha, Idukki district, Kerala, India. Local delivery and shipping options are confirmed on Instagram.</p></article>
  <article><h3>Bulk &amp; festive orders</h3><p>Planning a celebration, gift box or shop order? Tell us the quantity and products you need and we will put together an order for you.</p></article>
 </div>
 <div className="article-section"><h2>Ordering, delivery and bulk enquiries</h2><p>We make Kerala sweets, savouries and whole spice packs in small batches in Thodupuzha. When you message us, include the products and quantities you would like, the date you need them and your delivery location so we can confirm availability and price quickly.</p><p><Rich text="For festive boxes, events, offices and shops, send the occasion and approximate quantity and we will suggest a mix from our range. You can also read our [festive and bulk order guide](/guides/kerala-festive-gifting), browse [all products](/shop-all) or check the [frequently asked questions](/faq) before messaging."/></p></div>
 <div className="cta-row"><Enquire/><Browse label="See our products" alt/></div></section>
}

const faqs=[
 ['How do I place an order?','Message us on Instagram with the products and quantities you would like. We will confirm availability, price and delivery details with you there.'],
 ['Do you deliver?','We are based in Thodupuzha, Idukki district, Kerala. Delivery and shipping options depend on your location, message us on Instagram and we will help you arrange it.'],
 ['Do you take bulk or wholesale orders?','Yes. For festive boxes, shops, events or wholesale quantities, send us a direct message on Instagram and we will put together an order for you.'],
 ['Do you make festive gift boxes?','We can help you choose a mix of sweets, savouries and spices for Onam, Vishu, Diwali, gifting or family gatherings. Message us with your budget and preferences.'],
 ['What Kerala sweets and savouries do you make?','Our range includes jaggery chips with cashews, groundnut jaggery balls, murukku, sev, rainbow sugar balls, sugar nests and other colourful sweets. You can see the full list on the products page.'],
 ['Can I order whole spices?','Yes. We pack whole green cardamom, black peppercorns, cloves and cumin seeds. Message us on Instagram to check availability and quantities.'],
 ['How fresh are the products?','Our sweets, savouries and spices are prepared in small batches, so they reach you as fresh as possible.'],
 ['How should I store my order?','Keep sweets and savouries in an airtight container in a cool, dry place. Jaggery sweets can soften in humid weather, so keep the lid closed after serving. Store whole spices away from direct sunlight in an airtight container.'],
 ['What about allergens?','Our products may contain nuts, milk, sesame and other common allergens, and are prepared in a kitchen that handles them. Please ask us before ordering if you have allergies.'],
 ['Where is Navarah Food Products located?','Navarah Food Products is a small-batch kitchen in Thodupuzha, Idukki district, Kerala, India.']
]
function FAQ(){
 return <section className="page"><Crumbs items={[{name:'Home',path:'/'},{name:'FAQ'}]}/><span className="eyebrow">Good to know</span><h1>Frequently asked questions</h1>
 <p>Everything you need to know about ordering Navarah Kerala sweets, savouries and whole spices, delivery, storage and bulk orders.</p>
 <div className="faq">{faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
 <p><Rich text="Still have a question? Read our [festive and bulk order guide](/guides/kerala-festive-gifting) or message us on Instagram."/></p>
 <div className="cta-row"><Enquire label="Ask us on Instagram"/><Browse label="Browse products" alt/></div></section>
}

function Privacy(){
 return <section className="page"><Crumbs items={[{name:'Home',path:'/'},{name:'Privacy'}]}/><span className="eyebrow">Your information</span><h1>Privacy policy</h1>
 <p>This website is an informational showcase for Navarah Food Products. We do not offer accounts or online checkout, and we do not collect personal information through this site.</p>
 <p>When you contact us or place an order through Instagram, the details you share are handled through Instagram and used only to respond to your enquiry and fulfil your order. This site does not set cookies or use analytics or advertising trackers.</p>
 <p>Our pages link to Instagram. Their privacy practices are governed by Instagram&apos;s own policies. If you have any questions about your information, message us on Instagram and we will be glad to help.</p></section>
}

function Terms(){
 return <section className="page"><Crumbs items={[{name:'Home',path:'/'},{name:'Terms'}]}/><span className="eyebrow">The fine print</span><h1>Terms of use</h1>
 <p>By using this website you agree to these terms. The content here is for general information about Navarah Food Products and its range of Kerala sweets, savouries and whole spices.</p>
 <p>Products, prices, availability and delivery are confirmed with you directly through Instagram before an order is accepted. Product photographs are representative, since our products are made in small batches by hand, appearance may vary slightly.</p>
 <p>The Navarah name, logo and product images belong to Navarah Food Products and may not be reproduced without permission. We may update these terms from time to time, and continued use of the site means you accept the current version.</p>
 <div className="cta-row"><Enquire label="Questions? Message us"/></div></section>
}

function Shop(){
 return <><section className="page shop-head"><Crumbs items={[{name:'Home',path:'/'},{name:'Products'}]}/><span className="eyebrow">The full range</span><h1>Shop Kerala sweets, savouries &amp; whole spices</h1>
 <p>Browse the full Navarah range from Thodupuzha, Kerala: traditional Kerala sweets and crunchy savouries made in small batches, plus whole cardamom, black pepper, cloves and cumin for your kitchen.</p>
 <p>Choose a category below or browse everything on this page. Orders, availability and delivery are confirmed through Instagram direct messages.</p>
 <div className="cta-row"><a className="btn alt" href="/kerala-sweets-savouries">Kerala sweets &amp; savouries</a><a className="btn alt" href="/kerala-whole-spices">Whole spices</a></div></section>
 <ProductGroup spices/><ProductGroup/>
 <section><h2>Planning a festive or bulk order?</h2><p><Rich text="We put together custom boxes for Onam, Vishu, Diwali, weddings, offices and shops. Read our [festive gifting guide](/guides/kerala-festive-gifting) for a simple planning checklist, or browse the [Kerala food guides](/guides) for serving and storage ideas."/></p><div className="cta-row"><Enquire/><a className="btn alt" href="/contact">Contact us</a></div></section></>
}

function Product({index}){
 const info=productInfo[index]
 const spices=index>=spiceStart
 const savoury=isSavoury(index)
 const related=relatedMap[index]
 const guideLink=spices?'[guide to whole spices in the Kerala kitchen](/guides/kerala-whole-spices)':(savoury?'[guide to Kerala tea-time snacks](/guides/kerala-tea-time-snacks)':'[guide to traditional Kerala sweets](/guides/kerala-sweets-guide)')
 const collectionLink=spices?'[whole spices collection](/kerala-whole-spices)':'[Kerala sweets and savouries collection](/kerala-sweets-savouries)'
 const storage=spices?'Keep whole spices in an airtight container away from direct sunlight and moisture.':(savoury?'Keep in an airtight container in a cool, dry place, and use a dry spoon when serving so the crunch stays crisp.':'Keep in an airtight container in a cool, dry place. Jaggery-coated sweets can soften in humid weather, so close the lid properly after serving.')
 const allergen=spices?'If you have an allergy question, message us on Instagram before ordering.':'Our products may contain nuts, milk, sesame and other common allergens, and are prepared in a kitchen that handles them. Ask us on Instagram before ordering if you have allergies.'
 const crumbs=[{name:'Home',path:'/'},{name:'Products',path:'/shop-all'},{name:names[index]}]
 return <><section className="product"><Photo index={index} eager/><div><Crumbs items={crumbs}/><span className="eyebrow">{info.category}</span><h1>{names[index]}</h1>
 <p>{info.description}</p>
 <dl className="product-facts"><div><dt>Type</dt><dd>{info.category}</dd></div><div><dt>Texture</dt><dd>{info.texture}</dd></div><div><dt>Ingredients</dt><dd>{info.ingredients}</dd></div>{info.alsoKnown&&<div><dt>Also known as</dt><dd>{info.alsoKnown}</dd></div>}</dl>
 <p className="product-note">Freshly prepared in small batches in Thodupuzha, Kerala. Message us on Instagram to check availability and place your order.</p>
 <div className="cta-row"><Enquire/><a className="btn alt" href={spices?'/kerala-whole-spices':'/kerala-sweets-savouries'}>{spices?'More whole spices':'More sweets & savouries'}</a></div>
 <div className="related"><h3>You may also like</h3>{related.map(i=><a key={products[i]} href={products[i]}>{names[i]}</a>)}</div>
 </div></section>
 <section className="product-story"><div className="page"><h2>About {names[index]}</h2><p><Rich text={info.overview}/></p>
 <h2>{spices?'How to use '+names[index]:'How to serve '+names[index]}</h2><p><Rich text={info.serving}/></p>
 <h2>Storage and allergens</h2><p><Rich text={storage}/> <Rich text={allergen}/></p>
 <p><Rich text={'For more ideas, read our '+guideLink+' or browse the '+collectionLink+'. You can also see [all Navarah products](/shop-all) and our [frequently asked questions](/faq).'}/></p>
 <div className="cta-row"><Enquire/><a className="btn alt" href="/shop-all">Browse all products</a></div>
 </div></section></>
}

function HomeSchema(){
 const org={'@type':'Organization','@id':absUrl('/#organization'),name:SITE_NAME,url:absUrl('/'),logo:absUrl('/navarah-logo.svg'),image:absUrl('/icon-512.png'),description:'Small-batch kitchen in Thodupuzha, Kerala, making traditional Kerala sweets, savouries and whole spices.',address:{'@type':'PostalAddress',addressLocality:'Thodupuzha',addressRegion:'Kerala',addressCountry:'IN'},sameAs:[instagram]}
 return {'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':absUrl('/#website'),name:SITE_NAME,url:absUrl('/'),description:staticPages['/'].description,inLanguage:'en-IN',publisher:{'@id':org['@id']}},org]}
}

function buildSchema(meta){
 const p=meta.route
 if(!meta.schemaType)return null
 const trail=[{name:'Home',path:'/'}]
 if(meta.productIndex!=null)trail.push({name:'Products',path:'/shop-all'})
 if(meta.schemaType==='Article')trail.push({name:'Guides',path:'/guides'})
 if(meta.parents)trail.push(...meta.parents)
 if(meta.crumb)trail.push({name:meta.crumb,path:p})
 const crumbs=meta.schemaType==='WebSite'||trail.length<2?null:{'@type':'BreadcrumbList',itemListElement:trail.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:absUrl(item.path)}))}
 const graph=[]
 if(p==='/')return HomeSchema()
 const org={'@type':'Organization',name:SITE_NAME,url:absUrl('/'),logo:absUrl('/navarah-logo.svg'),sameAs:[instagram],address:{'@type':'PostalAddress',addressLocality:'Thodupuzha',addressRegion:'Kerala',addressCountry:'IN'}}
 if(meta.schemaType==='FAQPage'){
  graph.push({'@type':'FAQPage',name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN',mainEntity:faqs.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))})
 }else if(meta.schemaType==='CollectionPage'){
  let items
  if(meta.collection==='guides')items=guidePaths.map(g=>({url:g,name:guidePages[g].cardTitle}))
  else if(meta.collection==='sweets')items=products.map((url,i)=>({url,name:names[i]})).slice(0,spiceStart)
  else if(meta.collection==='spices')items=products.map((url,i)=>({url,name:names[i]})).slice(spiceStart)
  else items=products.map((url,i)=>({url,name:names[i]}))
  graph.push({'@type':'CollectionPage',name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN',mainEntity:{'@type':'ItemList',numberOfItems:items.length,itemListElement:items.map((item,i)=>({'@type':'ListItem',position:i+1,url:absUrl(item.url),name:item.name}))}})
 }else if(meta.schemaType==='Article'){
  graph.push({'@type':'Article',headline:meta.heading,description:meta.description,image:[absUrl(meta.image)],datePublished:PUBLISHED,dateModified:PUBLISHED,inLanguage:'en-IN',author:{'@type':'Organization',name:SITE_NAME,url:absUrl('/')},publisher:{'@type':'Organization',name:SITE_NAME,logo:{'@type':'ImageObject',url:absUrl('/navarah-logo.svg')}},mainEntityOfPage:{'@type':'WebPage','@id':absUrl(p)},url:absUrl(p)})
 }else if(meta.productIndex!=null){
  const i=meta.productIndex
  graph.push({'@type':'ItemPage',name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN',mainEntity:{'@type':'Product',name:names[i],description:productInfo[i].description,image:[absUrl(photos[i])],category:productInfo[i].category,brand:{'@type':'Brand',name:SITE_NAME},url:absUrl(p)}})
 }else if(meta.schemaType==='AboutPage'||meta.schemaType==='ContactPage'){
  graph.push({'@type':meta.schemaType,name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN',mainEntity:org})
 }else{
  graph.push({'@type':meta.schemaType,name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN'})
 }
 if(crumbs)graph.push(crumbs)
 return {'@context':'https://schema.org','@graph':graph}
}

function getMeta(route){
 const p=route==='/home-01'?'/':route
 const index=products.indexOf(p)
 if(index>=0){
  const info=productInfo[index]
  const meta={route:p,crumb:names[index],heading:names[index],title:info.metaTitle,description:info.metaDescription,image:photos[index],productIndex:index,schemaType:'ItemPage'}
  meta.schema=buildSchema(meta)
  return meta
 }
 const guide=guidePages[p]
 if(guide){
  const meta={route:p,crumb:guide.crumb,heading:guide.heading,title:guide.title,description:guide.metaDescription,image:guide.image,schemaType:'Article'}
  meta.schema=buildSchema(meta)
  return meta
 }
 const page=staticPages[p]
 if(page){
  const meta={route:p,...page}
  meta.schema=buildSchema(meta)
  return meta
 }
 return {route:p,heading:'Page not found',title:'Page not found | Navarah Food Products',description:'The page you requested could not be found. Browse Navarah Food Products for Kerala sweets, savouries and whole spices.',image:defaultImage,noindex:true,schema:null}
}

const sitemapPaths=['/','/shop-all','/kerala-sweets-savouries','/kerala-whole-spices','/guides',...guidePaths,'/about','/contact','/faq','/privacy','/terms',...products]

function setMetaTag(selector,attrs,create){
 let el=document.head.querySelector(selector)
 if(!el){el=create();document.head.appendChild(el)}
 for(const [key,value] of Object.entries(attrs)){if(value!=null)el.setAttribute(key,value)}
 return el
}

function applySeo(meta){
 document.title=meta.title
 setMetaTag('meta[name="description"]',{name:'description',content:meta.description},()=>document.createElement('meta'))
 setMetaTag('meta[name="robots"]',{name:'robots',content:meta.noindex?'noindex, nofollow':'index, follow, max-image-preview:large'},()=>document.createElement('meta'))
 const origin=siteOrigin()
 const url=origin?origin+meta.route:null
 let canonical=document.head.querySelector('link[rel="canonical"]')
 if(url){if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical)}canonical.href=url}
 else if(canonical)canonical.remove()
 const imageUrl=origin?origin+meta.image:meta.image
 const og={'og:type':meta.schemaType==='Article'?'article':'website','og:site_name':SITE_NAME,'og:locale':'en_IN','og:title':meta.title,'og:description':meta.description,'og:image':imageUrl,'og:url':url}
 for(const [property,content] of Object.entries(og))setMetaTag(`meta[property="${property}"]`,{property,content},()=>document.createElement('meta'))
 const twitter={'twitter:card':'summary_large_image','twitter:title':meta.title,'twitter:description':meta.description,'twitter:image':imageUrl}
 for(const [name,content] of Object.entries(twitter))setMetaTag(`meta[name="${name}"]`,{name,content},()=>document.createElement('meta'))
 let script=document.head.querySelector('script[data-seo-schema]')
 if(meta.schema){if(!script){script=document.createElement('script');script.type='application/ld+json';script.dataset.seoSchema='';document.head.appendChild(script)}script.textContent=JSON.stringify(meta.schema)}
 else if(script)script.remove()
}

function Page(){
 const index=products.indexOf(path)
 if(index>=0)return <Product index={index}/>
 if(path==='/shop-all')return <Shop/>
 if(path==='/kerala-sweets-savouries')return <Collection kind="sweets"/>
 if(path==='/kerala-whole-spices')return <Collection kind="spices"/>
 if(path==='/guides')return <GuidesHub/>
 const guide=guidePages[path]
 if(guide)return <Guide guide={guide}/>
 const screen=screens[path]
 if(screen)return React.createElement(screen)
 if(path!=='/home-01'&&path!=='/')return <section className="page"><h1>Page not found</h1><p>We could not find that page, but there is plenty to taste in our collection of Kerala sweets, savouries and whole spices.</p><div className="cta-row"><a className="btn" href="/">Go home</a><Browse/></div></section>
 return <Home/>
}

function ProductIntro(){
 const [visible,setVisible]=useState(true)
 const [leaving,setLeaving]=useState(false)
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setVisible(false);return}
  const finish=window.setTimeout(()=>setLeaving(true),2400)
  const remove=window.setTimeout(()=>setVisible(false),3000)
  return ()=>{window.clearTimeout(finish);window.clearTimeout(remove)}
 },[])
 useEffect(()=>{
  if(!visible)return
  const prior=document.body.style.overflow
  document.body.style.overflow='hidden'
  return ()=>{document.body.style.overflow=prior}
 },[visible])
 if(!visible)return null
 return <div className={'product-intro'+(leaving?' product-intro--leaving':'')} role="status" aria-label="Loading Navarah products">
  <img className="intro-logo" src="/navarah-logo.svg" alt="" aria-hidden="true"/>
  <div className="intro-gallery" aria-hidden="true">{photos.map((photo,index)=>{
   const ring=index<10?0:1
   const angle=(index-(ring?10:0))/(ring?9:10)*Math.PI*2-Math.PI/2
   const x=Math.cos(angle)*(ring?23:43),y=Math.sin(angle)*(ring?22:42)
   return <img className="intro-product" key={photo} src={photo} alt="" decoding="async" style={{'--i':index,'--x':x.toFixed(1)+'vw','--y':y.toFixed(1)+'vh','--start-x':(x*1.7).toFixed(1)+'vw','--start-y':(y*1.7).toFixed(1)+'vh','--mid-x':(x*.8).toFixed(1)+'vw','--mid-y':(y*.8).toFixed(1)+'vh','--turn':(index%2?'-':'')+(18+index*7)+'deg'}}/>
  })}</div>
 </div>
}

function App(){
 const [open,setOpen]=useState(false)
 useEffect(()=>{applySeo(getMeta(path))},[])
 useEffect(()=>{
  const close=event=>{if(event.key==='Escape')setOpen(false)}
  window.addEventListener('keydown',close)
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('seen',entry.isIntersecting)))
  document.querySelectorAll('h2,.page h1,.product h1').forEach(element=>observer.observe(element))
  return ()=>{observer.disconnect();window.removeEventListener('keydown',close)}
 },[])
 return <><ProductIntro/><header><div><a href="/shop-all">Products</a></div><a href="/" aria-label="Navarah Food Products home"><Brand/></a><div><button aria-expanded={open} onClick={()=>setOpen(true)}>Menu</button></div></header>
 {open&&<div className="shade" onClick={()=>setOpen(false)}><aside onClick={event=>event.stopPropagation()}><button autoFocus onClick={()=>setOpen(false)}>Close</button><Links/></aside></div>}
 <Page/><section className="cta"><h2>Craving a taste of home?</h2><p>Message us on Instagram to order your favourite Kerala sweets, savouries and spices, or explore the full range.</p><div className="cta-row"><Enquire/><Browse alt/></div></section><footer><div className="footer-brand"><Brand/><p>Traditional Kerala sweets, savouries and whole spices, handmade in small batches in Thodupuzha.</p></div><Links extra/></footer></>
}
/*__BOOT__*/
const container=document.getElementById('root')
const app=<App/>
if(container.hasChildNodes())hydrateRoot(container,app)
else createRoot(container).render(app)
