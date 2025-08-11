const competitiveSites = {
  competitiveSites: [
    {
      siteName: "github",
      iconifyClassname: "simple-icons:github",
      style: {
        color: "black",
      },
      profileLink: "https://github.com/gopalgoyal2002",
    },
    {
      siteName: "Codechef",
      iconifyClassname: "simple-icons:codechef",
      style: {
        color: "black",
      },
      profileLink: "https://www.codechef.com/users/goyalgopal2002",
    },
    {
      siteName: "leetcode",
      iconifyClassname: "simple-icons:leetcode",
      style: {
        color: "black",
      },
      profileLink: "https://leetcode.com/gopalgoyal612002/",
    },
    {
      siteName: "InterviewBit",
      iconifyClassname: "simple-icons:InterviewBit",
      style: {
        color: "black",
      },
      profileLink: "https://www.interviewbit.com/profile/gopal-goyal_990",
    },
  ],
};

const projects = {
  projects: [
    {
      Title: "Apartment Website",
      Desription: {
        desc: ["Scraped apartment data from other websites using Selenium and BeautifulSoup","Designed backend of this apartment sale website using Node.js",
        "Developed the frontend using ReactJs","Delivered this webapp for a client on Upwork with 5-star rating."],
      },
      github: "https://apartments-sale.com/",
      live: "https://apartments-sale.com/",
    },
    {
      Title: "Resume Parser and Filter by Job Description",
      Desription: {
        desc: ["Developed resume parser using Name Entity Recognition model and spaCy to extract name, email and phone etc.",
        "Trained the NER model after annotating some resumes and existing data.",
        "Filter the resumes based on a particular job description using semantic and contextual similarities.",
        "Developed a Django App to use these functionality."],
      },
      github: "https://github.com/gopalgoyal2002/Resume-Filter",
      live: "https://github.com/gopalgoyal2002/Resume-Filter",
    },
    {
      Title: "Blog WebApp",
      Desription: {
        desc: ["Designed Frontend in React then connected to the backend.",
          "Developed Backend in Node.js and MongoDB to write a blog."
        ],
      },
      github: "https://github.com/gopalgoyal2002/Blog-Web-App",
      live: "https://github.com/gopalgoyal2002/Blog-Web-App",
    },
    {
      Title: "Book Recommendation System",
      Desription: {
        desc: ["Developed a recommendation system using KNN (K nearest neighbor) algorithm on user ratings and book data."
        ,"Designed the Frontend by Streamlit (Python Library). This web app is hosted on Heroku Cloud Server."
    ],
      },
      github: "https://github.com/gopalgoyal2002/Book_Recommendation_System",
      live: "https://github.com/gopalgoyal2002/Book_Recommendation_System",
    },
    {
      Title: "E-commerce Web Application (MERN)",
      Desription: {
        desc: ["Built a live E-Commerce web app hosted on the Heroku cloud. And also create an Admin panel for admin operations ",
         "Developed APIs for Sign In/Up, user profile, admin panel cart, and CRUD functionality for products,users, and admin. ",
      "Technology used: ReactJs, Node.js, Express.js, and MongoDB."],
      },
      github: "https://github.com/gopalgoyal2002/Website-for-selling-book-in-MERN-Stack",
      live: "https://newbookstore1.herokuapp.com/",
    },
    {
      Title: "Matrix Converter (Web Development)",
      Desription: {
        desc: ["Developed a website for converting second or third-order matrix into Jordanized forms using Python, web template.",
      "Many forms of the matrix are visible on the web page like Transpose, Square, Jordan Form, and Determinant."],
      },
      github: "https://github.com/gopalgoyal2002/Mathmetical_Physics_project",
      live: "https://mpproject22.herokuapp.com/",
    },
    {
      Title: "My Portfolio",
      Desription: {
        desc: ["I developed a nicely framed website to showcase my portfolio.",
      "The webpage has the educational background page, projects, blogs, work experience, and contact details. Technology used: ReactJs, HTML, CSS."],
      },
      github: "https://github.com/gopalgoyal2002/Portfolio-React",
      live: "https://gopalportfolio2002.netlify.app",
    },
    {
      Title: "One Class Text Classification",
      Desription: {
        desc: ["Our goal is to classify the given text into two classes but we have only one class in training data.", "We used ensembles of models and implemented a research paper to solve this problem."],
      },
      github: "https://github.com/gopalgoyal2002/One_Class_Text_Classification",
      live: "https://github.com/gopalgoyal2002/One_Class_Text_Classification",
    },
    {
      Title: "Detecting Contradiction and Entailment Text",
      Desription: {
        desc: ["This is an NLP problem which defines how two sentences are related. These sentences are entailed, neutral and contradicted. Implemented an ANN after the embeddings from the BERT Model. Achieved 92.85% accuracy score",
        "Developed a TensorFlow-based model using BERT Model and ANN. The model has trained on the sentences dataset."],
      },
      github: "https://github.com/gopalgoyal2002",
      live: "https://github.com/gopalgoyal2002",
    },
    
  ],
};

const experience={
  experience:[
    {
      componyName:"Zeon AI Labs",
      time:"Sep 2023 - Present",
      desc:{
        description:["Implemented RAG pipeline and Chat Bot for Document Management System product",
        "Developed APIs for AI functionalities using FastAPI, deployed on ECS",
        "Added Cohere Ranker, BGE Retriever and Zephyr-Gemma endpoint in RAG",
        "Integrated Multi-Modals to handle text, images and tables in the documents",
        "Automated Invoice posting using AI and Manual Override with ERP Integration",
        "Built Python backend for processing Invoices deployed on Lambda",
        "Integrated text classification and extraction models after fine-tuning models",
        "Contributed to UI using ReactJs for InvoiceAI and other projects"]
      },
      link:"https://www.zeonai.com/",
      Designation:"Software Engineer"
    },
    {
      componyName:"ANZ Operation and Technology",
      time:"Jun 2023 - Sep 2023",
      desc:{
        description:["Tested custom components used in Fixed Income Trading systems",
        "Worked on automation testing using Java Cucumber framework",
        "Ensured quality and reliability of trading platform components"]
      },
      link:"https://www.anz.com.au/personal/",
      Designation:"Graduate Engineer"
    },
    {
      componyName:"Aryma Labs",
      time:"Jan 2023 - Feb 2023",
      desc:{
        description:["Created Python script to download all attachments from mail Inbox",
        "Trained NER model after annotating resumes and existing data using spaCy",
        "Extracted Indian names from resumes using Named Entity Recognition"]
      },
      link:"https://www.arymalabs.com/",
      Designation:"NLP Intern"
    },
    {
      componyName:"Zeon AI Labs",
      time:"Mar 2022 - Nov 2022",
      desc:{
        description:["Developed Microservices to build RAG pipeline for indexing and retrieving",
        "Built Auto-completion APIs on contextual tags using ElasticSearch",
        "Developed Twitter Sentiment Lambda for fetching tweets and storing in DynamoDB",
        "Conducted benchmark between Elasticsearch, Pinecone, and Milvus Databases",
        "Analyzed performance on different types of PDFs and documents"]
      },
      link:"https://www.zeonai.com/",
      Designation:"Software Engineering Intern"
    },
    {
      componyName:"Edunomics Tech Solution",
      time:"Dec 2021 - Jan 2022",
      desc:{
        description:["Maintained front-end and back-end design of client websites",
        "Created React tables in frontend and managed data flow using SQL queries",
        "Developed web pages using SiteJet development tool",
        "Fixed bugs and provided solutions to technical issues",
        "Technologies: React.js, Node.js, SiteJet"]
      },
      link:"https://techedunomics.netlify.app/",
      Designation:"Full Stack Developer Intern"
    }
  ]
}

const skills={
  web_skills:[
    {
      path:"",
      name:"HTML"
    },
    {
      path:"",
      name:"CSS"
    },
  ],
  cloud_skills:[
    {
      path:"",
      name:"S3"
    },
    {
      path:"",
      name:"Lambda"
    },
  ],
  backend_skills:[
    {
      path:"",
      name:"SQL"
    },
    {
      path:"",
      name:"Elastic Search"
    },
  ],
  ml_skills:[
    {
      path:"",
      name:"Tensor Flow"
    },
    {
      path:"",
      name:"NLP"
    },
  ]
}
const openSourceData={
  openSourceData : [
    {
    "Path":"images/Golem Networks.png",
    "componyName":"Golem Networks",
    "weblink":"https://www.golem.network/",
    "maingithub":"https://github.com/gopalgoyal2002/golem-js-preview-program",
    "repolink":"https://github.com/gopalgoyal2002/golem-js-preview-program",
    "heading":"Contributed to the review program and opened an issue...",
    "add":0,
    "subtract":0,
    },
  ]
}

const articles = {
  articles: [
    {
      id: 1,
      title: "PaLM: Scaling Language Modeling with Pathways",
      content: "Google's PaLM (Pathways Language Model) represents a significant advancement in large language models, achieving state-of-the-art performance across numerous language tasks. This article explores the innovative Pathways architecture, which enables more efficient training and inference compared to traditional approaches.\n\n## Key Innovations:\n\n**Pathways Architecture**: Unlike traditional models that process tasks sequentially, PaLM uses a unified approach that can handle multiple tasks simultaneously through shared computational resources.\n\n**Efficient Scaling**: PaLM demonstrates how to scale to 540 billion parameters while maintaining computational efficiency, a breakthrough in large model training.\n\n**Multilingual Capabilities**: The model shows remarkable performance across 100+ languages, making it truly global in scope.\n\n## Technical Deep Dive:\n\nWe'll explore the technical details of how PaLM achieves superior performance on reasoning tasks, code generation, and multilingual understanding. The Pathways approach introduces a new paradigm for AI model development that could shape the future of language modeling.\n\n## Real-World Applications:\n\n- **Code Generation**: PaLM excels at understanding and generating code across multiple programming languages\n- **Reasoning Tasks**: Shows improved performance on complex logical reasoning problems\n- **Multilingual Support**: Bridges language barriers in AI applications\n- **Efficient Training**: Reduces computational costs while improving performance",
      excerpt: "Explore Google's revolutionary PaLM model and its innovative Pathways architecture for scaling language models to unprecedented levels...",
      author: "Gopal Goyal",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["AI", "Language Models", "PaLM", "Google", "Machine Learning", "Deep Learning"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
      externalLink: "https://medium.com/@gopalgoyal612002/palm-scaling-language-modeling-with-pathways-52c8b4f57ecc",
      comments: []
    },
    {
      id: 2,
      title: "GPT-3 vs GPT-3.5: A Comprehensive Model Comparison",
      content: "The evolution from GPT-3 to GPT-3.5 represents a significant leap in natural language processing capabilities. This comprehensive analysis explores the architectural differences, training methodologies, and performance improvements across various NLP tasks.\n\n## Model Architecture Breakdown:\n\n**GPT-3 (Davinci)**: The foundational model with 175 billion parameters, capable of understanding and generating natural language with high quality.\n\n**GPT-3.5 Series Evolution**:\n- **Text-davinci-001**: InstructGPT model using Feedback Made Easy (FeedMe) strategy\n- **Code-davinci-002**: Code-focused model, base of GPT-3.5 series\n- **Text-davinci-002**: Enhanced InstructGPT with improved instruction following\n- **Text-davinci-003**: PPO reinforcement learning integration\n- **GPT-3.5-turbo**: Most capable and cost-effective model\n\n## Performance Improvements:\n\n**Code Generation**: 40% improvement in code quality and understanding\n**Instruction Following**: Better adherence to user prompts and constraints\n**Cost Efficiency**: 10x reduction in API costs with GPT-3.5-turbo\n**Chat Optimization**: Enhanced conversational abilities and context understanding\n\n## Real-World Applications:\n\n- **Software Development**: Improved code generation and debugging assistance\n- **Content Creation**: Better writing and editing support\n- **Customer Service**: Enhanced chatbot capabilities\n- **Education**: Personalized learning and tutoring systems",
      excerpt: "Dive deep into the evolution from GPT-3 to GPT-3.5, understanding the architectural improvements and performance enhancements...",
      author: "Gopal Goyal",
      date: "2024-03-10",
      readTime: "12 min read",
      tags: ["AI", "GPT-3", "GPT-3.5", "Language Models", "OpenAI", "NLP", "Machine Learning"],
      image: "https://images.unsplash.com/photo-1673187730327-4b8e6c4c8c8c?w=800&h=400&fit=crop",
      externalLink: "https://medium.com/@gopalgoyal612002",
      comments: []
    },
    {
      id: 3,
      title: "Building Scalable React Applications: Best Practices & Architecture",
      content: "React has revolutionized how we build user interfaces, but scaling React applications requires careful consideration of architecture, state management, and performance optimization. This comprehensive guide covers the essential strategies for building enterprise-grade React applications.\n\n## Architecture Patterns:\n\n**Component Design**: Learn how to create reusable, maintainable components that scale with your application.\n\n**State Management**: Explore Redux, Context API, and modern state management solutions for complex applications.\n\n**Performance Optimization**: Implement code splitting, lazy loading, and memoization techniques.\n\n## Advanced Topics:\n\n**Server-Side Rendering (SSR)**: Improve SEO and initial load performance with Next.js and SSR strategies.\n\n**Testing Strategies**: Comprehensive testing approaches using Jest, React Testing Library, and E2E testing.\n\n**Deployment & CI/CD**: Streamline your deployment process with modern DevOps practices.\n\n## Real-World Examples:\n\n- **E-commerce Platforms**: Handle complex state and user interactions\n- **Dashboard Applications**: Manage real-time data and complex UI components\n- **Mobile-First Design**: Responsive design patterns for all devices\n- **Performance Monitoring**: Tools and techniques for monitoring application performance",
      excerpt: "Master the art of building scalable React applications with proven architecture patterns and performance optimization techniques...",
      author: "Gopal Goyal",
      date: "2024-02-20",
      readTime: "15 min read",
      tags: ["React", "Web Development", "Frontend", "JavaScript", "Performance", "Architecture"],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
      externalLink: "https://medium.com/@gopalgoyal612002",
      comments: []
    },
    {
      id: 4,
      title: "Machine Learning in Production: From Model to Deployment",
      content: "Building machine learning models is just the beginning. Deploying them in production requires careful consideration of infrastructure, monitoring, and maintenance. This article covers the complete ML lifecycle from development to production deployment.\n\n## ML Pipeline Architecture:\n\n**Data Pipeline**: Robust data collection, preprocessing, and validation systems.\n\n**Model Training**: Scalable training pipelines with version control and experiment tracking.\n\n**Model Serving**: Efficient model deployment using containerization and microservices.\n\n## Production Challenges:\n\n**Model Monitoring**: Track model performance, data drift, and prediction quality in real-time.\n\n**Scalability**: Handle increasing load with horizontal scaling and load balancing.\n\n**Security**: Implement proper authentication, authorization, and data privacy measures.\n\n## Deployment Strategies:\n\n- **Docker Containers**: Package models with dependencies for consistent deployment\n- **Kubernetes**: Orchestrate ML services with proper resource management\n- **API Design**: RESTful and GraphQL APIs for model serving\n- **Monitoring & Logging**: Comprehensive observability for production ML systems",
      excerpt: "Learn how to take your machine learning models from development to production with robust deployment strategies...",
      author: "Gopal Goyal",
      date: "2024-01-28",
      readTime: "18 min read",
      tags: ["Machine Learning", "MLOps", "Deployment", "Production", "Docker", "Kubernetes", "AI"],
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=400&fit=crop",
      externalLink: "https://medium.com/@gopalgoyal612002",
      comments: []
    },
    {
      id: 5,
      title: "Cloud Computing with AWS: A Developer's Guide",
      content: "Amazon Web Services (AWS) has become the backbone of modern cloud infrastructure. This comprehensive guide covers essential AWS services, best practices, and real-world implementation strategies for developers.\n\n## Core AWS Services:\n\n**Compute Services**: EC2, Lambda, and ECS for scalable computing resources.\n\n**Storage Solutions**: S3, EBS, and Glacier for different storage requirements.\n\n**Database Services**: RDS, DynamoDB, and ElastiCache for various data needs.\n\n## Advanced Topics:\n\n**Serverless Architecture**: Build scalable applications without managing servers.\n\n**Security & Compliance**: Implement proper IAM, VPC, and security best practices.\n\n**Cost Optimization**: Strategies for minimizing AWS costs while maintaining performance.\n\n## Real-World Applications:\n\n- **Web Applications**: Scalable web services with auto-scaling capabilities\n- **Data Processing**: Big data pipelines using EMR and Glue\n- **Machine Learning**: SageMaker for ML model training and deployment\n- **IoT Solutions**: Connected device management with IoT Core and Greengrass",
      excerpt: "Master AWS cloud services and build scalable, secure applications with industry best practices...",
      author: "Gopal Goyal",
      date: "2024-02-05",
      readTime: "20 min read",
      tags: ["AWS", "Cloud Computing", "DevOps", "Serverless", "Infrastructure", "Security"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
      externalLink: "https://medium.com/@gopalgoyal612002",
      comments: []
    },
    {
      id: 6,
      title: "Natural Language Processing: From Theory to Practice",
      content: "Natural Language Processing (NLP) has evolved dramatically with the advent of transformer models and large language models. This article explores the theoretical foundations and practical applications of modern NLP techniques.\n\n## NLP Fundamentals:\n\n**Text Preprocessing**: Tokenization, stemming, and normalization techniques.\n\n**Language Models**: Understanding BERT, GPT, and transformer architectures.\n\n**Named Entity Recognition**: Identifying and classifying named entities in text.\n\n## Advanced Applications:\n\n**Sentiment Analysis**: Understanding emotions and opinions in text data.\n\n**Machine Translation**: Building multilingual translation systems.\n\n**Question Answering**: Creating intelligent Q&A systems.\n\n**Text Generation**: Creative and informative text generation capabilities.\n\n## Implementation Guide:\n\n- **Python Libraries**: spaCy, NLTK, and Hugging Face Transformers\n- **Model Fine-tuning**: Adapting pre-trained models for specific tasks\n- **Evaluation Metrics**: BLEU, ROUGE, and other NLP evaluation methods\n- **Production Deployment**: Scaling NLP models for real-world applications",
      excerpt: "Explore the fascinating world of Natural Language Processing with practical examples and implementation strategies...",
      author: "Gopal Goyal",
      date: "2024-03-15",
      readTime: "16 min read",
      tags: ["NLP", "Machine Learning", "AI", "Transformers", "BERT", "Text Processing"],
      image: "https://images.unsplash.com/photo-1673187730327-4b8e6c4c8c8c?w=800&h=400&fit=crop",
      externalLink: "https://medium.com/@gopalgoyal612002",
      comments: []
    }
  ]
};

export { competitiveSites, projects, experience, skills, openSourceData, articles };