/* Prices copied 2026-12-11 from the booking widget on each service page of shimisdayspa.com
   (see NOTES.md). from:true = shown there as "Starts From". Spelling fixed only for obvious typos.
   Never add or change a price without the owner.
   book = page on their site with the live booking widget for that category.
   Shared by pricing.html and booking.html. */
const PRICES = [
  {id:'hair', book:'https://www.shimisdayspa.com/hair/', title:'Hair', groups:[
    {name:'Cuts & styling', items:[
      ["Women's Haircut", 65, true], ["Men's Haircut", 35, true], ['Shampoo & Blow-dry', 40, true], ['Blow Dry', 35, true], ['Permanent', 85, true]]},
    {name:'Color', items:[
      ['Base Color', 60, true], ['Full Hair Color', 100, true], ['Partial Highlight', 130, true], ['Full Highlight', 180, true], ['Full Balayage', 250, true], ['Toner', 35, true]]},
    {name:'Treatments', items:[
      ['Intense Mask', 45, false], ['Botox Treatment', 100, true], ['Full Keratin Treatment', 250, true]]},
  ]},
  {id:'nails', book:'https://www.shimisdayspa.com/nails/', title:'Nails', groups:[
    {name:'Manicure & pedicure', items:[
      ['Manicure Standard', 15, true, 'Nails are cut, cleaned & shaped, cuticles are cut, and nails are painted with a color of your choice.'],
      ['Manicure Spa', 25, true, 'Hands are placed in a heated bubble spa, nails are cut, cleaned & shaped, cuticles are cut, hands & arms are massaged, hands are exfoliated, and nails are painted with a color of your choice.'],
      ['Manicure Gel', 30, true, 'Nails are cut, cleaned & shaped, cuticles are cut, and nails are painted with a gel color of your choice.'],
      ['Manicure Gel with Removal', 35, true],
      ['Pedicure Regular', 25, true], ['Pedicure Spa', 35, true], ['Manicure & Pedicure', 45, true]]},
    {name:'Nail services', items:[
      ['Acrylic Full Set', 40, true], ['Acrylic Fill', 30, true], ['Pink & White Full Set Ombre', 50, true], ['Pink & White Fill Ombre', 35, true],
      ['Jelly Nails', 55, true], ['Polish Change Hands', 10, true], ['Polish Change Feet', 15, true]]},
    {name:'Nail art', items:[
      ['Full Set + Basic Design', 65, true, '1-2 nails designed per hand. Price varies depending on the details of each design and if studs, crystals etc. are used.'],
      ['Full Set + Full Hand Design', 85, true, '3-5 nails designed per hand. Price varies depending on the details of each design and if studs, crystals etc. are used.'],
      ['Full Set + Unlimited Designs', 150, true, 'Full set + unlimited designs including 3D art, hand painted art, and Swarovski crystals. Depending on the length price may increase.']]},
  ]},
  {id:'facials', book:'https://www.shimisdayspa.com/facials/', title:'Facials', groups:[
    {name:'Facials', items:[
      ['Regular Facial', 60], ['Antiage Facial', 85], ['Bio Face Lift', 85], ['Micro-Dermabrasion', 95], ['Peeling', 95],
      ['Facial with Extractions', 100], ['Hydrating Facial with Vitamin C', 100], ['Rosacea Facial', 110],
      ['Antiage with Collagen Veil', 120], ['Antiage with Radio Frequency', 120], ['Back Facial', 125], ['Hydro Dermoabrasion', 160]]},
    {name:'Advanced treatments', items:[
      ['Microneedling Facial (Derma-Pen)', 250],
      ['Plasma Microneedle', 299, false, 'Platelet-rich plasma can have skin-regenerating properties, which can be enhanced by the revitalizing effect of microneedling.']]},
  ]},
  {id:'makeup', book:'https://www.shimisdayspa.com/makeup/', title:'Makeup', groups:[
    {name:'Makeup', items:[
      ['Junior', 45, true], ['Traditional Application', 60, true], ['Smokey Glam', 65, true], ['Bridal', 80, true], ['Airbrush', 100, true]]},
  ]},
  {id:'wax', title:'Waxing', ask:true, groups:[
    {name:'Face', items:[['Eyebrows'],['Lip'],['Chin'],['Cheeks'],['Nose'],['Ears'],['Sideburns'],['Full Face']]},
    {name:'Body', items:[['Under Arms'],['Half Arms'],['Full Arms'],['Shoulders'],['Full Back'],['Stomach Full'],['Bikini Line'],['Bikini Full'],['Bikini Brazilian'],['Butt Full'],['Inner Thigh'],['Upper Legs'],['Lower Legs'],['Full Legs'],['Toes']]},
  ]},
];
