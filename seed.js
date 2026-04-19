import Skill from '../models/Skill.js'
import HRProfile from '../models/HRProfile.js'
import Post from '../models/Post.js'
import User from '../models/User.js'

const SKILLS = [
  { name: 'Java Backend Development', role: 'Backend Developer', level: 'Advanced', category: 'Technical', description: 'Building REST APIs, microservices and enterprise applications using Java and Spring Boot.', imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg', tags: ['Java', 'Spring Boot', 'Cloud Computing'] },
  { name: 'Python for Data Science', role: 'Data Scientist', level: 'Intermediate', category: 'Technical', description: 'Using Python, NumPy, Pandas and Matplotlib to clean data and create insights.', imageUrl: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg', tags: ['Python', 'Data Science', 'Machine Learning'] },
  { name: 'Machine Learning Engineer', role: 'ML Engineer', level: 'Advanced', category: 'Technical', description: 'Designing, training and deploying ML models for real business problems.', imageUrl: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg', tags: ['Machine Learning', 'Artificial Intelligence', 'Python'] },
  { name: 'Cloud Computing with AWS', role: 'Cloud Engineer', level: 'Intermediate', category: 'Technical', description: 'Working with EC2, S3, Lambda and networking to deploy scalable systems.', imageUrl: 'https://images.pexels.com/photos/2706379/pexels-photo-2706379.jpeg', tags: ['Cloud Computing', 'AWS', 'Java'] },
  { name: 'Prompt Engineering for AI', role: 'Prompt Engineer', level: 'Intermediate', category: 'Technical', description: 'Designing prompts and workflows to get high‑quality answers from large language models.', imageUrl: 'https://images.pexels.com/photos/669612/pexels-photo-669612.jpeg', tags: ['Prompt Engineer', 'Artificial Intelligence'] },
  { name: 'SAP Functional Consultant', role: 'SAP Consultant', level: 'Beginner', category: 'Technical', description: 'Understanding SAP modules and mapping business processes into the system.', imageUrl: 'https://images.pexels.com/photos/1181465/pexels-photo-1181465.jpeg', tags: ['SAP', 'Hrs'] },
  { name: 'Photography & Editing', role: 'Photographer', level: 'Advanced', category: 'Creative', description: 'Capturing and editing photos for products, portraits and travel stories.', imageUrl: 'https://images.pexels.com/photos/5999794/pexels-photo-5999794.jpeg', tags: ['Photography', 'Editing'] },
  { name: 'Digital Arts & Illustration', role: 'Illustrator', level: 'Intermediate', category: 'Creative', description: 'Creating digital illustrations, icons and marketing assets using design tools.', imageUrl: 'https://images.pexels.com/photos/6898859/pexels-photo-6898859.jpeg', tags: ['Arts', 'Animation'] },
  { name: '2D Animation for Explainers', role: 'Animator', level: 'Intermediate', category: 'Creative', description: 'Designing storyboard, assets and 2D animations for product explainer videos.', imageUrl: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg', tags: ['Animation', 'Editing'] },
]

const HR_PROFILES = [
  { name: 'Anjali Sharma', company: 'TechCorp India', role: 'Senior Technical Recruiter', photoUrl: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg', skills: ['Java', 'Python', 'Cloud Computing'], bio: 'Hiring for backend and cloud roles. 8+ years in tech recruitment.' },
  { name: 'Rajesh Kumar', company: 'DataFlow Analytics', role: 'Talent Acquisition Lead', photoUrl: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg', skills: ['Data Science', 'Machine Learning', 'AI'], bio: 'Looking for ML engineers and data scientists. Connect for opportunities.' },
  { name: 'Priya Mehta', company: 'StartupHub', role: 'HR Manager', photoUrl: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg', skills: ['Full Stack', 'React', 'Node.js'], bio: 'Building engineering teams for startups. Full-stack and frontend focus.' },
  { name: 'Vikram Singh', company: 'FinTech Solutions', role: 'Technical Recruiter', photoUrl: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg', skills: ['Java', 'Spring Boot', 'Microservices'], bio: 'Fintech hiring: Java, microservices, distributed systems.' },
  { name: 'Sneha Patel', company: 'Creative Labs', role: 'HR Partner', photoUrl: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg', skills: ['Design', 'UI/UX', 'Animation'], bio: 'Design and creative talent. UI/UX and animation roles.' },
]

export async function seedData() {
  const skillCount = await Skill.countDocuments()
  if (skillCount === 0) {
    await Skill.insertMany(SKILLS)
    console.log('Seeded skills')
  }
  const hrCount = await HRProfile.countDocuments()
  if (hrCount === 0) {
    await HRProfile.insertMany(HR_PROFILES)
    console.log('Seeded HR profiles')
  }
  const postCount = await Post.countDocuments()
  if (postCount === 0) {
    const author = await User.findOne()
    if (author) {
      const demoPosts = [
        {
          title: 'Java backend developer open to roles',
          bio: 'Experienced in building REST APIs with Spring Boot and working on microservices in cloud environments.',
          skills: ['Java', 'Spring Boot', 'Cloud Computing'],
          mediaUrl: SKILLS[0]?.imageUrl || '',
          mediaType: 'image',
        },
        {
          title: 'Machine learning engineer looking for ML projects',
          bio: 'Hands-on with Python, scikit-learn and basic deep learning. Interested in real-world ML problems.',
          skills: ['Python', 'Machine Learning', 'Artificial Intelligence'],
          mediaUrl: SKILLS[2]?.imageUrl || '',
          mediaType: 'image',
        },
        {
          title: 'Creative editor and photographer',
          bio: 'Skilled in product photography and video editing. Looking for roles in creative teams.',
          skills: ['Photography', 'Editing'],
          mediaUrl: SKILLS[6]?.imageUrl || '',
          mediaType: 'image',
        },
      ]

      await Post.insertMany(
        demoPosts.map((p) => ({
          ...p,
          authorId: author._id,
          authorName: author.name || 'Demo User',
          authorPhotoUrl: author.photoUrl || '',
          authorEmail: author.email || '',
          authorPhone: author.phone || '',
        })),
      )
      console.log('Seeded demo posts')
    } else {
      console.log('No users found; skipping demo posts seeding')
    }
  }
}
