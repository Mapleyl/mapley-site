/* Shared by the demo editor (index.html) and demo pages (view.html): trades, sample services, job types.
   Prices and names are examples only. */
/* Sample content for each kind of business. Prices and names are examples only. */
var SAMPLE={
  barber:{who:'Choose your barber',role:'Barber',team:['Alex','Jay','Sam'],svcs:[['Skin fade',40,22],['Classic cut',30,18],['Beard trim',20,12],['Cut & beard',50,28],['Kids cut',30,14]]},
  hair:{who:'Choose your stylist',role:'Stylist',team:['Kirsty','Megan','Lou'],svcs:[['Cut & blow dry',60,45],['Full colour',120,85],['Balayage',180,120],['Root tint',90,55],['Blow dry',45,28]]},
  nails:{who:'Choose your technician',role:'Nail technician',team:['Chloe','Amy','Jess'],svcs:[['Gel manicure',45,25],['BIAB infills',60,32],['Acrylic full set',90,40],['Gel pedicure',50,28],['Removal',20,10]]},
  beauty:{who:'Choose your therapist',role:'Therapist',team:['Sophie','Ella','Rae'],svcs:[['Classic lash set',90,45],['Lash infill',60,30],['Brow lamination',45,35],['Brow wax & tint',30,18],['Facial',60,40]]},
  tattoo:{who:'Choose your artist',role:'Artist',team:['Dex','Mia','Rob'],svcs:[['Consultation',30,0],['Small piece',60,80],['Half day',240,250],['Full day',420,450]]},
  therapy:{who:'Choose your therapist',role:'Therapist',team:['Hannah','Tom','Priya'],svcs:[['Sports massage',60,45],['Deep tissue',45,40],['Back & shoulders',30,30],['First assessment',45,50]]},
  pets:{who:'Choose your groomer',role:'Groomer',team:['Beth','Callum','Zoe'],svcs:[['Small dog full groom',90,35],['Large dog full groom',120,55],['Bath & brush',60,25],['Nail clip',15,8]]},
  fitness:{who:'Choose your trainer',role:'Trainer',team:['Ryan','Kate','Leon'],svcs:[['1-to-1 session',60,35],['Taster session',30,15],['Couples session',60,50],['Fitness assessment',45,25]]},
  general:{who:'Choose who',role:'Team',team:['Alex','Sam','Jo'],svcs:[['Standard appointment',60,40],['Short appointment',30,25],['Consultation',30,0],['Extended appointment',90,60]]},
  clean:{svcs:[['Lounge carpet',45,45],['Stairs & landing',45,40],['3-seater sofa',60,55],['Bedroom carpet',30,30],['Whole house',240,180]]},
  mobile:{svcs:[['Standard visit',60,40],['Full service',120,75],['Quick visit',30,25]]},
  quote:{jobs:['New job','Repair','Something else']}
};

/* Quote-first trades get job types that fit the trade */
var JOBS={'Builder':['Extension','Kitchen','Bathroom','Repair','Something else'],'Plumber':['Leak or repair','Boiler','Bathroom','New install','Something else'],
  'Electrician':['Fault or repair','Rewire','New sockets or lights','EV charger','Something else'],'Roofer':['Leak','Repair','New roof','Gutters','Something else'],
  'Plasterer':['Ceiling','Walls','Skim','Rendering','Something else'],'Painter & decorator':['One room','Whole house','Outside','Wallpaper','Something else'],
  'Joiner / carpenter':['Doors','Kitchen','Built-in storage','Flooring','Something else'],'Landscaper':['Patio','Fencing','Turf','Garden design','Something else'],
  'Locksmith':['Locked out','Change locks','New locks','Something else'],'Photographer':['Wedding','Portraits','Event','Business','Something else']};

/* [label, group, page style, sample set] */
var TRADES=[
 ['Barber','Hair & beauty','shop','barber'],['Hair salon','Hair & beauty','shop','hair'],['Nail technician','Hair & beauty','shop','nails'],['Lashes & brows','Hair & beauty','shop','beauty'],['Beauty salon','Hair & beauty','shop','beauty'],['Aesthetics clinic','Hair & beauty','shop','beauty'],['Spray tan','Hair & beauty','shop','beauty'],['Makeup artist','Hair & beauty','home','mobile'],['Tattoo studio','Hair & beauty','shop','tattoo'],['Piercing studio','Hair & beauty','shop','tattoo'],
 ['Personal trainer','Health & fitness','shop','fitness'],['Yoga or pilates','Health & fitness','shop','fitness'],['Massage therapist','Health & fitness','shop','therapy'],['Sports therapist','Health & fitness','shop','therapy'],['Physio','Health & fitness','shop','therapy'],['Chiropractor','Health & fitness','shop','therapy'],['Counsellor','Health & fitness','shop','general'],
 ['Dog groomer','Pets','shop','pets'],['Mobile dog groomer','Pets','home','mobile'],['Dog walker','Pets','home','mobile'],['Dog trainer','Pets','shop','general'],
 ['Carpet cleaner','Home services','home','clean'],['Window cleaner','Home services','home','clean'],['Domestic cleaner','Home services','home','clean'],['Oven cleaner','Home services','home','clean'],['Gardener','Home services','home','mobile'],['Car valeting','Home services','home','mobile'],['Mobile mechanic','Home services','home','mobile'],['Pest control','Home services','home','mobile'],
 ['Builder','Trades & building','quote','quote'],['Plumber','Trades & building','quote','quote'],['Electrician','Trades & building','quote','quote'],['Roofer','Trades & building','quote','quote'],['Plasterer','Trades & building','quote','quote'],['Painter & decorator','Trades & building','quote','quote'],['Joiner / carpenter','Trades & building','quote','quote'],['Landscaper','Trades & building','quote','quote'],['Locksmith','Trades & building','quote','quote'],
 ['Driving instructor','Lessons & other','home','general'],['Tutor','Lessons & other','shop','general'],['Music teacher','Lessons & other','shop','general'],['Photographer','Lessons & other','quote','quote'],['Accountant','Lessons & other','shop','general'],
 ['Something else','Not listed','shop','general']];
