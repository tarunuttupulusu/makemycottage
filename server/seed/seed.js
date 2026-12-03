const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: __dirname + '/../.env' }); // Load env variables

const User = require('../models/User');
const Project = require('../models/Project');
const Service = require('../models/Service');
const Gallery = require('../models/Gallery');
const Testimonial = require('../models/Testimonial');
const SiteContent = require('../models/SiteContent');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/makemycottage');

const seedData = async () => {
  try {
    await User.deleteMany();
    await Project.deleteMany();
    await Service.deleteMany();
    await Gallery.deleteMany();
    await Testimonial.deleteMany();
    await SiteContent.deleteMany();

    console.log('Data cleared...');

    // Users
    await User.create({
      name: 'Admin',
      email: 'admin@makemycottage.com',
      password: 'Admin@123',
      role: 'admin'
    });

    // Projects
    const projects = await Project.insertMany([
      {
        name: 'Woodland Retreat',
        location: 'Shamshabad, Hyderabad',
        type: 'Wooden Home',
        description: 'A luxurious wooden home nestled in nature, providing a serene environment away from the city hustle.',
        shortDescription: 'Luxurious wooden home in Shamshabad.',
        specifications: { builtUpArea: '2500 sq ft', locationType: 'Suburban', projectType: 'Residential', constructionType: 'Wood Frame', completion: '2023', materials: ['Teak Wood', 'Pine', 'Glass'] },
        status: 'completed',
        featured: true,
        order: 1
      },
      {
        name: 'Heritage Farmstead',
        location: 'Chevella, Hyderabad',
        type: 'Farm House',
        description: 'Spacious farm house combining modern amenities with traditional wooden architecture.',
        shortDescription: 'Modern farm house in Chevella.',
        specifications: { builtUpArea: '4000 sq ft', locationType: 'Rural', projectType: 'Farm House', constructionType: 'Hybrid', completion: '2022', materials: ['Wood', 'Stone'] },
        status: 'completed',
        featured: true,
        order: 2
      },
      {
        name: 'Pine Valley Cottage',
        location: 'Ananthagiri Hills',
        type: 'Cottage',
        description: 'Cozy cottage surrounded by pine trees, perfect for weekend getaways.',
        shortDescription: 'Cozy weekend cottage in Ananthagiri.',
        specifications: { builtUpArea: '1200 sq ft', locationType: 'Hill Station', projectType: 'Weekend Home', constructionType: 'Log Cabin', completion: '2024', materials: ['Pine Wood', 'Slate'] },
        status: 'in-progress',
        featured: false,
        order: 3
      },
      {
        name: 'Cedar View Residence',
        location: 'Shamirpet, Hyderabad',
        type: 'Wooden Home',
        description: 'Elegant two-story wooden residence with lake views and expansive decking.',
        shortDescription: 'Two-story wooden home near Shamirpet lake.',
        specifications: { builtUpArea: '3200 sq ft', locationType: 'Suburban', projectType: 'Residential', constructionType: 'Wood Frame', completion: '2023', materials: ['Cedar', 'Glass'] },
        status: 'completed',
        featured: true,
        order: 4
      },
      {
        name: 'Bamboo Grove Resort',
        location: 'Nagarjuna Sagar',
        type: 'Resort Cottage',
        description: 'Eco-friendly resort cottages made predominantly from treated bamboo and wood.',
        shortDescription: 'Eco-friendly resort cottages.',
        specifications: { builtUpArea: '800 sq ft per unit', locationType: 'Riverside', projectType: 'Commercial', constructionType: 'Bamboo & Wood', completion: '2022', materials: ['Bamboo', 'Teak'] },
        status: 'completed',
        featured: false,
        order: 5
      },
      {
        name: 'Oak Haven',
        location: 'Vikarabad, Hyderabad',
        type: 'Prefabricated Home',
        description: 'Quick-assembly prefabricated home offering modern living with minimal environmental impact.',
        shortDescription: 'Modern prefabricated home in Vikarabad.',
        specifications: { builtUpArea: '1800 sq ft', locationType: 'Suburban', projectType: 'Residential', constructionType: 'Prefab Wood', completion: '2024', materials: ['Oak', 'Steel'] },
        status: 'upcoming',
        featured: false,
        order: 6
      },
      {
        name: 'A Frame Resort',
        location: 'Karnataka, India',
        type: 'Resort Cottage',
        description: 'Signature architectural A-frame chalet resort engineered with steep asphalt shingle rooflines, high-volume vaulted ceilings, and panoramic geometric glass facades set against Karnataka’s rocky hillside terrain.',
        shortDescription: 'Signature architectural A-frame chalet resort in Karnataka.',
        specifications: { builtUpArea: '2400 sq ft', locationType: 'Hillside Resort', projectType: 'Resort Cottage', constructionType: 'Pre-Engineered Timber A-Frame', completion: '2024', materials: ['Canadian Pine', 'Asphalt Shingles', 'Architectural Glass', 'Stone Plinth'] },
        status: 'completed',
        featured: true,
        order: 7
      },
      {
        name: 'Amruthalli',
        location: 'Amruthahalli, Bangalore, Karnataka',
        type: 'Cottage',
        description: 'Authentic solid Russian pine log cottage featuring precision tongue-and-groove interlocking joinery, vaulted rafter ceilings, and rapid dry-construction engineering in Amruthahalli, Karnataka.',
        shortDescription: 'Solid pine timber log cottage in Amruthahalli, Bangalore.',
        specifications: { builtUpArea: '1200 sq ft', locationType: 'Urban Residential Annex', projectType: 'Cottage', constructionType: 'Solid Pine Tongue-and-Groove Logs', completion: '2024', materials: ['Nordic Pine', 'Corrugated Metal Roof', 'Masonry Plinth'] },
        status: 'completed',
        featured: true,
        order: 8
      },
      {
        name: 'Commission Works',
        location: 'Pergola Pavilion Estate, Karnataka',
        type: 'Custom Structure',
        description: 'Artisanal bespoke octagonal timber gazebo pavilion featuring intricate diamond latticework balustrades, a two-tier hipped shingle roof, and an ornamental ventilated cupola lantern.',
        shortDescription: 'Bespoke octagonal pergola gazebo pavilion.',
        specifications: { builtUpArea: '450 sq ft', locationType: 'Estate Garden', projectType: 'Custom Structure', constructionType: 'Octagonal Timber Framing & Granite Plinth', completion: '2024', materials: ['Seasoned Pine', 'Lattice Screens', 'Asphalt Shingles', 'Black Granite'] },
        status: 'completed',
        featured: true,
        order: 9
      },
      {
        name: 'Farm House Cottage',
        location: 'Kanakamamidi',
        type: 'Farm House',
        description: 'Serene solid timber farmhouse cottage featuring a covered pergola-style verandah porch, gabled pine rooflines, and rapid turnkey pre-engineered woodcraft in Kanakamamidi.',
        shortDescription: 'Solid pine timber farmhouse cottage with pergola verandah.',
        specifications: { builtUpArea: '1500 sq ft', locationType: 'Farmland Estate', projectType: 'Farm House', constructionType: 'Solid Pine Timber Logs & Pergola Porch', completion: '2024', materials: ['Nordic Pine', 'Treated Timber Columns', 'Insulated Roof', 'Masonry Plinth'] },
        status: 'completed',
        featured: true,
        order: 10
      },
      {
        name: 'XProject',
        location: 'Maredumilli, Andhra Pradesh',
        type: 'Resort Cottage',
        description: 'Eco-conscious luxury forest resort chalets engineered with solid timber log walls, warm ambient porch illumination, and multi-tiered gabled rooflines set deep within Maredumilli’s lush rainforest canopy.',
        shortDescription: 'Luxury forest eco-resort chalets in Maredumilli.',
        specifications: { builtUpArea: '1800 sq ft', locationType: 'Rainforest Hill Station', projectType: 'Resort Cottage', constructionType: 'Solid Timber Log Chalets & Raised Plinth', completion: '2024', materials: ['Russian Pine', 'Timber Rafters', 'Multi-Tier Roof', 'Stone Plinth'] },
        status: 'completed',
        featured: true,
        order: 11
      },
      {
        name: 'Nelmangala Ashram',
        location: 'Nelamangala Town, Karnataka',
        type: 'Cottage',
        description: 'Spiritual retreat sanctuary and eco-cottage campus featuring authentic solid pine timber log architecture, an ornamental prayer hall portico, and tranquil landscaped garden walks in Nelamangala, Karnataka.',
        shortDescription: 'Spiritual retreat sanctuary and eco-cottages in Nelamangala.',
        specifications: { builtUpArea: '3500 sq ft', locationType: 'Spiritual Retreat Campus', projectType: 'Cottage', constructionType: 'Solid Pine Timber Logs & Granite Plinth', completion: '2024', materials: ['Russian Pine', 'Entrance Portico', 'Granite Plinth', 'Insulated Roof'] },
        status: 'completed',
        featured: true,
        order: 12
      },
      {
        name: 'Nursery Stall',
        location: 'Rajahmundry, Andhra Pradesh',
        type: 'Custom Structure',
        description: 'Artisanal commercial timber retail kiosk engineered with solid pine wall planks, integrated botanical display tiers, and warm accent lighting at Rajahmundry Airport, Andhra Pradesh.',
        shortDescription: 'Commercial retail wooden kiosk at Rajahmundry Airport.',
        specifications: { builtUpArea: '320 sq ft', locationType: 'Airport Terminal Concourse', projectType: 'Custom Structure', constructionType: 'Modular Solid Pine Timber Kiosk', completion: '2024', materials: ['Nordic Pine', 'Fire-Retardant Wood', 'Glass Shelving', 'LED Lighting'] },
        status: 'completed',
        featured: true,
        order: 13
      },
      {
        name: 'Octagonal House',
        location: 'Madanapalle, Andhra Pradesh',
        type: 'Wooden Home',
        description: 'Signature two-story octagonal pine timber villa featuring an authentic radial sunburst roof, central structural king-post column, and cantilevered viewing balcony in Madanapalle.',
        shortDescription: 'Signature 2-story octagonal pine timber residence in Madanapalle.',
        specifications: { builtUpArea: '1,450 sq ft', locationType: 'Hillside Estate', projectType: 'Wooden Home', constructionType: 'Solid Pine Log System with Radial King-Post Roof', completion: '2024', materials: ['Seasoned Nordic Pine', 'Composite Asphalt Shingles', 'Architectural Glass', 'Marine Balcony Decking'] },
        status: 'completed',
        featured: true,
        order: 14
      },
      {
        name: 'Ravi Ceramics',
        location: 'Karnataka, India',
        type: 'Custom Structure',
        description: 'Bespoke rooftop timber gazebo pavilion and architectural wooden showcase crafted with seasoned Nordic pine, lattice trellis pillars, radial LED ceiling illumination, and built-in planters for Ravi Ceramics in Karnataka.',
        shortDescription: 'Commercial rooftop timber gazebo pavilion and architectural wooden showcase in Karnataka.',
        specifications: { builtUpArea: '450 sq ft', locationType: 'Commercial Rooftop Terrace', projectType: 'Custom Structure', constructionType: 'Modular Pine Timber Gazebo with Trellis Screens', completion: '2024', materials: ['Nordic Pine', 'Asphalt Shingles', 'LED Profile Strips', 'Protective Stains'] },
        status: 'completed',
        featured: true,
        order: 15
      },
      {
        name: 'Terrace Wooden Cafe',
        location: 'Bangalore, Karnataka',
        type: 'Custom Structure',
        description: 'Artisanal rooftop wooden cafe and al-fresco timber lounge featuring Nordic pine canopy rafters, continuous perimeter banquette seating, vertical privacy louvers, and warm ambient evening illumination in Bangalore.',
        shortDescription: 'Commercial rooftop wooden cafe & al-fresco timber lounge in Bangalore.',
        specifications: { builtUpArea: '680 sq ft', locationType: 'Commercial Rooftop Lounge', projectType: 'Custom Structure', constructionType: 'Pre-Engineered Pine Timber Pavilion & Perimeter Bench System', completion: '2024', materials: ['Nordic Pine', 'Patterned Ceramic Tiles', 'LED Downlights', 'Outdoor Stains'] },
        status: 'completed',
        featured: true,
        order: 16
      },
      {
        name: 'Velugu School',
        location: 'Madanapalle, Andhra Pradesh',
        type: 'Custom Structure',
        description: 'Purpose-built solid pine timber special education facility featuring barrier-free wheelchair ramps, acoustic timber classrooms, louvered ventilation windows, and a covered verandah in Madanapalle.',
        shortDescription: 'Institutional wooden school campus for Divyangjan in Madanapalle.',
        specifications: { builtUpArea: '2,200 sq ft', locationType: 'Institutional School Campus', projectType: 'Custom Structure', constructionType: 'Pre-Engineered Solid Log System & Barrier-Free Verandah', completion: '2024', materials: ['Nordic Pine', 'Corrugated Roofing', 'Timber Louvers', 'Eco-Friendly Stains'] },
        status: 'completed',
        featured: true,
        order: 17
      },
      {
        name: 'X Cottage',
        location: 'Nandi Hills, Karnataka',
        type: 'Cottage',
        description: 'Elevated two-story hillside stilt cottage featuring solid Scandinavian pine log construction, cantilevered viewing deck, external timber staircase, and panoramic foothills vista of Nandi Hills.',
        shortDescription: 'Elevated 2-story stilt wooden cottage & holiday villa at Nandi Hills.',
        specifications: { builtUpArea: '1,250 sq ft', locationType: 'Hillside Stilt Estate', projectType: 'Cottage', constructionType: 'Steel Stilt Plinth & Solid Pine Log System', completion: '2024', materials: ['Nordic Pine', 'Steel Stilt Base', 'Composite Corrugated Roof', 'Walnut Stains'] },
        status: 'completed',
        featured: true,
        order: 18
      },
      {
        name: 'DSR Wooden Cottage',
        location: 'Kukatpally, Hyderabad, Telangana',
        type: 'Cottage',
        description: 'Bespoke rooftop wooden cottage retreat featuring twin gabled Scandinavian pine chalets, private four-poster canopy suite, and an illuminated glass pergola terrace lounge in Kukatpally, Hyderabad.',
        shortDescription: 'Rooftop wooden cottage & private terrace retreat in Kukatpally, Hyderabad.',
        specifications: { builtUpArea: '1,100 sq ft', locationType: 'Rooftop Terrace Estate', projectType: 'Cottage', constructionType: 'Solid Pine Timber Logs & Glass Pergola', completion: '2024', materials: ['Nordic Pine', 'Glass Pergola', 'Four-Poster Bed', 'Thermal Insulation'] },
        status: 'completed',
        featured: true,
        order: 19
      },
      {
        name: 'Trinayam Wellness Centre and Resorts',
        location: 'Kadapa, Andhra Pradesh',
        type: 'Resort Cottage',
        description: 'Holistic wooden wellness resort and yoga retreat in Kadapa featuring a multi-tiered shingle-roofed timber meditation pavilion, sunlit A-frame gable cottages, swimming pool deck, and Warli-accented dining halls.',
        shortDescription: 'Holistic wooden wellness resort & yoga retreat in Kadapa.',
        specifications: { builtUpArea: '8,500 sq ft', locationType: 'Wellness Resort Campus', projectType: 'Resort Cottage', constructionType: 'Multi-Tiered Solid Pine Pavilion & Timber Cottages', completion: '2024', materials: ['Nordic Pine', 'Architectural Shingles', 'Gable Glass', 'Natural Wood Stains'] },
        status: 'completed',
        featured: true,
        order: 20
      },
      {
        name: 'VSR Wind Wave Resorts',
        location: 'Madanapalle, Andhra Pradesh',
        type: 'Resort Cottage',
        description: 'Hillside boutique resort in Madanapalle featuring elevated solid pine timber cottages under tall eucalyptus trees, a two-story timber-clad lounge deck, and landscaped fire-pit courtyards.',
        shortDescription: 'Boutique hillside wooden resort cottages & bistro lounge in Madanapalle.',
        specifications: { builtUpArea: '4,200 sq ft', locationType: 'Hillside Resort Estate', projectType: 'Resort Cottage', constructionType: 'Elevated Plinth Pine Log Cottages & Timber Lounge', completion: '2024', materials: ['Nordic Pine', 'Stone Masonry Plinths', 'Walnut Stains', 'Steel & Glass'] },
        status: 'completed',
        featured: true,
        order: 21
      },
      {
        name: 'The Woodz Resorts',
        location: 'Madanapalle, Andhra Pradesh',
        type: 'Resort Cottage',
        description: 'Forest-canopy wooden resort in Madanapalle featuring an A-frame glazed reception lodge, stone-plinth solid pine guest cottages, and twin-track woodland pathways.',
        shortDescription: 'Forest-canopy wooden resort & A-frame lodge in Madanapalle.',
        specifications: { builtUpArea: '6,400 sq ft', locationType: 'Forest Hillside Resort', projectType: 'Resort Cottage', constructionType: 'Nordic Pine Log System on Stone Masonry Plinths', completion: '2024', materials: ['Nordic Pine', 'Stone Masonry Plinths', 'Gable Glass', 'Natural Stains'] },
        status: 'completed',
        featured: true,
        order: 22
      }
    ]);

    // Services
    await Service.insertMany([
      { name: 'Wooden Homes', description: 'Custom designed wooden homes built for durability and aesthetics.', image: '/uploads/wooden-home.jpg', order: 1 },
      { name: 'Farm Houses', description: 'Spacious farm houses that blend naturally with the surrounding landscape.', image: '/uploads/farmhouse.jpg', order: 2 },
      { name: 'Cottage Homes', description: 'Cozy and comfortable cottage homes perfect for vacations or retreats.', image: '/uploads/cottage.jpg', order: 3 },
      { name: 'Prefabricated Homes', description: 'High-quality prefab homes assembled quickly on your site.', image: '/uploads/prefab.jpg', order: 4 },
      { name: 'Resort Cottages', description: 'Commercial resort cottages designed for luxury and comfort.', image: '/uploads/resort.jpg', order: 5 },
      { name: 'Custom Structures', description: 'Gazebos, pergolas, and other custom wooden structures.', image: '/uploads/custom.jpg', order: 6 }
    ]);

    // Gallery
    const galleryItems = [
      { category: 'Homes', image: { url: '/uploads/g1.jpg', alt: 'Wooden home exterior' } },
      { category: 'Interiors', image: { url: '/uploads/g2.jpg', alt: 'Wooden interior' } },
      { category: 'Cottages', image: { url: '/uploads/g3.jpg', alt: 'Cottage in woods' } },
      { category: 'Details', image: { url: '/uploads/g4.jpg', alt: 'Wood texture' } },
      { category: 'Completed Projects', image: { url: '/uploads/g5.jpg', alt: 'Completed home' } },
      { category: 'Outdoor', image: { url: '/uploads/g6.jpg', alt: 'Deck and patio' } },
      { category: 'Construction', image: { url: '/uploads/g7.jpg', alt: 'Under construction' } },
      { category: 'Homes', image: { url: '/uploads/g8.jpg', alt: 'Modern wooden house' } }
    ];
    // Assign project refs
    galleryItems.forEach((item, index) => {
        if(index < projects.length) item.projectRef = projects[index]._id;
    });
    await Gallery.insertMany(galleryItems);

    // Testimonials
    await Testimonial.insertMany([
      { quote: 'MakeMyCottage built our dream farmhouse perfectly.', customerName: 'Rajesh K', location: 'Hyderabad', project: 'Heritage Farmstead' },
      { quote: 'The attention to detail in our wooden home is phenomenal.', customerName: 'Sunita M', location: 'Shamshabad' },
      { quote: 'Eco-friendly and delivered on time.', customerName: 'Vikram S', location: 'Vikarabad' },
      { quote: 'Best investment we made for our weekend getaway.', customerName: 'Anita R', location: 'Ananthagiri' }
    ]);

    // Site Content
    await SiteContent.insertMany([
      { key: 'contact_info', value: { phone: '+91 9876543210', email: 'info@makemycottage.com', address: 'Banjara Hills, Hyderabad' } },
      { key: 'social_links', value: { facebook: 'https://facebook.com', instagram: 'https://instagram.com' } },
      { key: 'homepage_text', value: { title: 'Crafting Your Dream Wooden Spaces', subtitle: 'Sustainable, beautiful, and built to last.' } }
    ]);

    console.log('Data Imported!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
