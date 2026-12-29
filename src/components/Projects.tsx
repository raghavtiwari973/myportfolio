import React, { useState } from 'react';
import { ExternalLink, Github, Sparkles, BookOpen, FolderOpen, Search, FileCode2 } from 'lucide-react';

const Projects = () => {
  const [activeTab, setActiveTab] = useState<'major' | 'minor' | 'blogs'>('major');
  const [searchQuery, setSearchQuery] = useState('');

  const projects = [
    {
      id: 1,
      title: 'Devops Automation using Python',
      description: 'Built a Python-based tool that automates cloning a GitHub repo, building a Docker image, pushing it to Docker Hub, and deploying it to Kubernetes—all in one click. Speeds up the CI/CD pipeline and reduces manual work.',
      technologies: ['Docker', 'GitHub', 'Kubernetes', 'Jenkins'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_devops-python-automation-activity-7354242636498546688-zh0N?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/pymenu-',
      gradient: 'from-purple-400 via-pink-500 to-red-500',
      delay: 0,
      type: 'minor',
    },
    {
      id: 2,
      title: 'Senso AI',
      description: 'Developed an interactive emotional support chatbot using Python, OpenAI\'s Gemini API, and Gradio. The app responds to user feelings in natural language, styled with custom CSS and designed to offer a comforting user experience. Focused on mental well-being, it allows users to express emotions and receive AI-generated supportive replies in real time.',
      technologies: ['Python', 'Streamlit', 'GeminiAPI', 'Gradio'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-ai-llm-activity-7345169501778341889-49fz?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/senso',
      gradient: 'from-green-400 via-blue-500 to-purple-600',
      delay: 200,
      type: 'minor',
    },
    {
      id: 3,
      title: 'Python Email Sender',
      description: 'Built a lightweight Python tool that uses smtplib and MIME to send Gmail messages securely over TLS. The script prompts for subject and body at runtime, logs in with an app‑specific password, and delivers email in one click—perfect for quick notifications or transactional mail.',
      technologies: ['smtplib', 'MIMEText', 'MIMEMultipart'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-automation-smtp-activity-7347314438112219136-RNXn?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/mail',
      gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
      delay: 400,
      type: 'minor',
    },
    {
      id: 4,
      title: 'CI/CD Pipeline',
      description: 'To enhance my DevOps skills and streamline development workflows, I designed and implemented a CI/CD pipeline using Jenkins — a powerful open-source automation server. This pipeline helps me deliver applications faster and more reliably by automating the entire software delivery process from code commit to production deployment.',
      technologies: ['Git & GitHub', 'Jenkins', 'Docker', 'DockerHub','	Kubernetes'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_jenkins-redhat-linux-activity-7349869236627886083-VoOZ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/CI-CD',
      gradient: 'from-orange-400 via-red-500 to-pink-500',
      delay: 600,
      type: 'major',
    },
    {
      id: 5,
      title: 'Google Search Engine-Intelio',
      description: "Intelio is a clean, privacy-first search engine interface built using Python and Streamlit. It fetches search results from DuckDuckGo and presents them in a modern, Google-style UI. The app supports searching the web, news, and images — all from one place. It's lightweight, fast, and doesn't track users. Perfect for anyone who wants a personal search dashboard without the clutter.",
      technologies: ['Python', '	Streamlit (for UI)', '	DuckDuckGo HTML scraping','	requests'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_ai-searchengine-streamlit-activity-7354265376236457984-zQBj?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/Search_Google',
      gradient: 'from-blue-400 via-cyan-500 to-teal-500',
      delay: 800,
      type: 'major',
    },
    {
      id: 6,
      title: 'Dockerized Linear Regression',
      description: 'This project demonstrates how to build and run a Linear Regression model using Python inside a Docker container. The main goal is to show how machine learning code can be packaged, deployed, and executed in a consistent environment — regardless of the underlying operating system. By containerizing the Linear Regression model, you ensure that all dependencies are installed, versions are fixed, and your code runs the same way everywhere — making it ideal for testing, deployment, or sharing your ML work.',
      technologies: ['	Python3', 'numpy, pandas, sklearn, matplotlib', '	Docker','	Dockerfile','Linear Regression (from scikit-learn)'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_machinelearning-docker-python-activity-7351300513096794112-Jw4W?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/Linear-Regression-Model',
      gradient: 'from-violet-400 via-purple-500 to-indigo-600',
      delay: 1000,
      type: 'major',
    },
    {
      id: 7,
      title: 'GUI programs in Linux',
      description: 'To improve the graphical and terminal experience on Linux systems, I implemented a multi-environment setup by installing advanced terminal emulators and lightweight desktop environments. This setup is especially useful for developers and sysadmins who prefer a customizable, multi-terminal workflow and responsive GUIs.',
      technologies: ['Tilix', 'KDE Plasma', 'Xfce Desktop'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_linux-opensource-sysadmin-activity-7348470953049280514-taLZ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/-terminals_GUI_interfaces_Linux',
      gradient: 'from-emerald-400 via-teal-500 to-cyan-600',
      delay: 1200,
      type: 'minor',
    },
    {
      id: 8,
      title: 'Change the logo or icon in Linux',
      description: 'Linux applications use .desktop files to define how they appear in menus and launchers. I modified these files to replace default app icons with custom PNG images, giving a clean, personalized look to my GUI.This involved editing .desktop files (like appname.desktop) and updating the Icon path to point to my preferred image. The change reflects immediately across the desktop environment.',
      technologies: ['nano', '	.desktop files in /usr/share/applications/', '.png, .svg'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_linux-opensource-customization-activity-7348750305032892418-HtW3?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/change_icon_linux_app',
      gradient: 'from-amber-400 via-orange-500 to-red-600',
      delay: 1400,
      type: 'minor',
    },
    {
      id: 9,
      title: 'Menu Driven Python Project',
      description: 'SocialComm Automator – Unified Python CLI for Communication Developed a Python-based terminal app that automates email, SMS, WhatsApp, and social media communication through a single menu-driven interface. Modular, secure, and API-ready architecture allows integration with Twilio, Gmail, and major social platforms.',
      technologies: ['Python', 'input(), print(), if-elif structure', 'Twilio API'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-automation-100daysofcode-activity-7348455845015232512-9f-t?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/menu-driven-Python-project-',
      gradient: 'from-rose-400 via-pink-500 to-purple-600',
      delay: 1600,
      type: 'minor',
    },
    {
      id: 10,
      title: 'WhatsApp Message Using Python',
      description: 'This project demonstrates how to send WhatsApp messages programmatically using Python and the Twilio API. By leveraging Twilio\'s official Python SDK, I built a simple script that authenticates with Twilio\'s messaging service and sends a WhatsApp message to a verified phone number. This solution is ideal for automated messaging systems, chatbots, notification services, or real-time alerts in enterprise and personal projects.',
      technologies: ['	Twilio Programmable Messaging API', 'Python', '	twilio'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-whatsappapi-twilio-activity-7348448300619976704-u3M-?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/automate-WhatsApp-',
      gradient: 'from-indigo-400 via-purple-500 to-pink-600',
      delay: 1800,
      type: 'minor',
    },
    {
      id: 15,
      title: 'Automate Instagram ',
      description: 'This project demonstrates how to automate Instagram content posting using Python and the official Meta (Facebook) Graph API. It allows uploading and publishing an image along with a caption directly to an Instagram Business account — all programmatically, without using the mobile app. By using a two-step process (media creation + publishing) and a long-lived access token, the script offers a scalable way to post branded content, scheduled campaigns, or automate marketing workflows via Instagram.',
      technologies: ['Python', '	requests module', '	Meta Graph API v20.0', '	Long-Lived Instagram Access Token','	Publicly accessible image URL','time.sleep() to wait before publish'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-instagramapi-automation-activity-7348440767712935936-y9kQ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/automate-Instagram',
      gradient: 'from-blue-400 via-cyan-500 to-teal-600',
      delay: 2000,
      type: 'minor',
    },
    {
      id: 16,
      title: ' Send real-time SMS Messages using Python ',
      description: 'This project demonstrates how to send real-time SMS messages using Python and the Twilio API. By securely authenticating with Twilio using your Account SID and Auth Token, the script allows a user to enter a custom message in the terminal and send it instantly to any mobile number. This solution is ideal for alert systems, 2FA (two-factor authentication), automated reminders, or customer communication pipelines.',
      technologies: ['Python', 'Twilio Programmable SMS API', 'account_sid, auth_token (Twilio)', '	input() function (for message body)','	twilio.rest.Client'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-twilio-apis-activity-7348404118127788034-pf8I?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/sms',
      gradient: 'from-green-400 via-emerald-500 to-teal-600',
      delay: 2200,
      type: 'minor',
    },
    {
      id: 17,
      title: 'Make a Phone Call Using Python & Twilio',
      description: 'This Python project demonstrates how to initiate a phone call programmatically using the Twilio Voice API. With just a few lines of code, the script authenticates using Twilio credentials, dials a recipient’s phone number, and plays back audio using TwiML instructions hosted at a public URL. This functionality is ideal for automated voice notifications, appointment reminders, emergency alerts, or IVR (interactive voice response) systems.',
      technologies: ['Python', 'Twilio Programmable Voice API', 'account_sid, auth_token', 'TwiML (Twilio Markup Language) via URL'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-twilio-voiceapi-activity-7348410570083090432-R8vS?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/PhoneCall',
      gradient: 'from-purple-400 via-violet-500 to-indigo-600',
      delay: 2400,
      type: 'minor',
    },
    {
      id: 18,
      title: 'LinkedIn automation script using Python',
      description: 'Developed a Python application that uses OAuth 2.0 with a Flask callback server to retrieve access tokens for LinkedIn. This is the foundation for building social posting bots or integrating user content publishing features into custom platforms.',
      technologies: ['Python', '	Flask (for handling OAuth callback)', 'LinkedIn REST API', 'requests module'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-linkedinapi-automation-activity-7348418095968866304-2JZj?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/automate-linkedin-post',
      gradient: 'from-orange-400 via-amber-500 to-yellow-600',
      delay: 2600,
      type: 'minor',
    },
    {
      id: 19,
      title: 'Automated Twitter Posting with Python',
      description: 'This project demonstrates how to automate tweeting on Twitter (X) using Python and the Tweepy library, which is a Python wrapper for the Twitter API. The script authenticates using the OAuth 1.0a protocol and posts a tweet containing text and hashtags. This can be used for automated social media bots, daily updates, news broadcasters, or developer portfolio integrations.',
      technologies: ['Python', 'Tweepy (Twitter API Wrapper)', '	Twitter API v1.1 (OAuth 1.0a)', '	api.update_status(tweet)'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-twitterapi-api-activity-7348425647771308032-3veK?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/automate-Twitter-X-',
      gradient: 'from-pink-400 via-rose-500 to-red-600',
      delay: 2800,
      type: 'minor',
    },
    {
      id: 20,
      title: 'Facebook Automation with Python',
      description: 'This Python project demonstrates how to automatically post content to a Facebook Page using the Meta (Facebook) Graph API. With a valid Page Access Token, the script sends a POST request to the Facebook API to publish a custom message directly to the Page’s feed. This is ideal for businesses, marketers, or developers building content automation systems, scheduled publishing tools, or social media dashboards.',
      technologies: ['Python', 'requests', 'Meta Graph API', '	Facebook Page Access Token'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-facebookapi-graphapi-activity-7348433195589128192-Hsj-?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/automate-Facebook',
      gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
      delay: 3000,
      type: 'minor',
    },
    {
      id: 21,
      title: '  SnapShot – Camera Photo Capture & Save App',
      description: "SnapShot is a simple and elegant web app that lets users capture photos using their device's camera directly from the browser — no installation needed. With a click, the app shows a live camera preview, takes a snapshot, and lets the user download the photo as a PNG file. It’s ideal for quick demos, ID photos, selfie stations, or adding image capture functionality to any website.",
      technologies: ['	HTML5 + CSS3', 'JavaScript '],
      liveUrl: 'https://raghavtiwari974.github.io/Photo_JavaScript/',
      githubUrl: 'https://github.com/raghavtiwari974/Photo_JavaScript',
      gradient: 'from-lime-400 via-green-500 to-emerald-600',
      delay: 3200,
      type: 'minor',
    },
    {
      id: 22,
      title: 'EasyMail – Contact Form with EmailJS',
      description: "EasyMail is a clean, modern, and fully functional email contact form that sends messages directly to your inbox — without needing a backend server! It's powered by EmailJS, a service that connects frontend forms to email using secure APIs. This is perfect for portfolios, business sites, feedback forms, or any project where you need users to contact you — without setting up Node.js, PHP, or databases.",
      technologies: ['	HTML5, CSS3', 'JavaScript ', '	EmailJS'],
      liveUrl: 'https://raghavtiwari974.github.io/Auto_reply_mail/',
      githubUrl: 'https://github.com/raghavtiwari974/Auto_reply_mail',
      gradient: 'from-red-400 via-pink-500 to-purple-600',
      delay: 3400,
      type: 'minor',
    },
    {
      id: 23,
      title: ' Capture & Send Photo via Email',
      description: 'This is a simple web app that allows users to capture a photo using their webcam and send it via email directly from the browser—no backend required. It uses HTML, CSS, JavaScript, the Canvas API for capturing the image, and EmailJS to send the captured photo as an embedded image in an email. When the user opens the app, it accesses their webcam, lets them capture a frame, and sends it using a pre-defined email template. The UI is clean, modern, and mobile-friendly. This project is ideal for quick photo feedback, online verification, or attendance with proof—perfect for learning frontend APIs and integrating third-party services without needing a server.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'EmailJS'],
      liveUrl: 'https://raghavtiwari974.github.io/auto-mail-photo/',
      githubUrl: 'https://github.com/raghavtiwari974/auto-mail-photo',
      gradient: 'from-teal-400 via-cyan-500 to-blue-600',
      delay: 3600,
      type: 'minor',
    },
    {
      id: 24,
      title: 'AI Medical Report Analyzer',
      description: 'The AI Medical Report Analyzer is a Streamlit-based web application that allows users to upload their medical reports (PDF or TXT), and interact with them through an intelligent chatbot. Powered by Google Gemini and LangChain, the app reads, processes, vectorizes, and understands the content — enabling users to ask natural language questions and get meaningful answers based on the contents of their report. This tool is especially helpful for patients, caregivers, or even doctors who want quick and accessible interpretations of clinical documents.',
      technologies: ['langchain_google_genai', 'GoogleGenerativeAIEmbeddings ', 'fitz'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_ai-langchain-streamlit-activity-7354284258309390336-n9li?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/medical-report-AI',
      gradient: 'from-amber-400 via-orange-500 to-red-600',
      delay: 3800,
      type: 'major',
    },
    {
      id: 25,
      title: 'Record & Send Video via Email',
      description: "This web-based application allows users to record a video directly from their webcam, preview it, and then send the recorded video via email — all from within a browser. It's a lightweight, no-install tool perfect for quick video messages, feedback submissions, or even asynchronous team updates. Using the browser's media capabilities and EmailJS integration, it captures video and audio, encodes it into WebM format, and sends it via email without any backend server — keeping the architecture clean and fast to deploy.",
      technologies: ['JavaScript', 'HTML', 'CSS'],
      liveUrl: 'https://raghavtiwari974.github.io/video-mail/',
      githubUrl: 'https://github.com/raghavtiwari974/video-mail',
      gradient: 'from-pink-400 via-purple-500 to-indigo-600',
      delay: 4000,
      type: 'minor',
    },
    {
      id: 26,
      title: 'Send WhatsApp Message Instantly from Your Browser',
      description: "This is a simple yet powerful web-based tool that allows users to send WhatsApp messages directly from a browser without saving the number. Whether you're reaching out to customers, sending reminders, or just messaging friends, this app lets you do it faster and smoother. You just type the recipient’s phone number (with country code) and your message, hit the button, and it opens WhatsApp with your message ready to send.It's a perfect lightweight tool for freelancers, marketers, or customer support agents who need a quick way to initiate WhatsApp chats.",
      technologies: ['JavaScript', 'HTML', 'CSS', 'WhatsApp API'],
      liveUrl: 'https://raghavtiwari974.github.io/whatsapp-msg-java/',
      githubUrl: 'https://github.com/raghavtiwari974/whatsapp-msg-java',
      gradient: 'from-green-400 via-blue-500 to-purple-600',
      delay: 4200,
      type: 'minor',
    },
    {
      id: 27,
      title: 'Smart Map App',
      description: `The Smart Map App is a responsive, browser-based mini web application that integrates Google Maps and Geolocation API to offer three main features:\n\n📍 Show My Location: Detects the user’s current geographical coordinates using the browser’s geolocation and displays the location in an embedded Google Map.\n\n🧭 Show Route: Accepts a destination from the user and opens a Google Maps route from the user's current location to the destination in a new tab. A static preview of the destination is also shown in the iframe.\n\n🔍 Search Nearby: Lets users search for nearby places (like ATMs, cafes, gyms) based on their current location. The search results open in a new Google Maps tab with a fallback preview inside the app.\n\nThis app is ideal for lightweight travel, delivery, or local discovery needs. It demonstrates how simple HTML, CSS, and JavaScript can integrate powerful mapping services in a user-friendly UI.`,
      technologies: ['JavaScript', 'HTML', 'CSS'],
      liveUrl: 'https://raghavtiwari974.github.io/geo-store-location/',
      githubUrl: 'https://github.com/raghavtiwari974/geo-store-location',
      gradient: 'from-yellow-400 via-orange-500 to-red-600',
      delay: 4400,
      type: 'minor',
    },
    {
      id: 28,
      title: ' Smart Product Recommender',
      description: "The Smart Product Recommender is a lightweight web-based application that intelligently tracks a user's product interactions and suggests relevant items based on their clicks. It mimics a basic recommender system commonly used in e-commerce platforms like Amazon or Flipkart.",
      technologies: ['JavaScript', 'HTML', 'CSS'],
      liveUrl: ' https://raghavtiwari974.github.io/viewcard/',
      githubUrl: 'https://github.com/raghavtiwari974/viewcard',
      gradient: 'from-blue-400 via-cyan-500 to-indigo-600',
      delay: 4600,
      type: 'minor',
    },
    {
      id: 29,
      title: 'Expense Tracker',
      description: 'Track your daily expenses with this simple app. Add, edit, and delete transactions. Data is stored in local storage for persistence.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'LocalStorage'],
      liveUrl: '#',
      githubUrl: '#',
      gradient: 'from-rose-400 via-pink-500 to-purple-600',
      delay: 4800,
      type: 'minor',
    },
   
    {
      id: 30,
      title: ' IP & Location Finder Web App',
      description: "The IP & Location Finder is a simple, interactive web tool that helps users instantly discover their public IP address and geographical location (city, region, and country) with just one click. This user-friendly application fetches real-time location data using an external API and displays it in a clean, minimal interface. It's perfect for quick IP lookups or educational demonstrations of how client-side JavaScript can work with public APIs. When the user clicks the 'Get IP & Location' button, the app sends a request to the ipapi.co service and displays the response details in a visually styled result box. The app handles both successful lookups and error scenarios gracefully.",
      technologies: ['HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://raghavtiwari974.github.io/IP_finder-location/',
      githubUrl: 'https://github.com/raghavtiwari974/IP_finder-location',
      gradient: 'from-green-400 via-emerald-500 to-teal-600',
      delay: 5000,
      type: 'minor',
    },
     {
      id: 11,
      title: 'Firefox in Docker ',
      description: 'I deployed Mozilla Firefox inside a Docker container to enable GUI-based browser access in isolated, containerized environments. This setup is useful for secure web testing, automation tasks, or running browsers on headless servers. I used noVNC to access the Firefox interface directly from a web browser without installing any GUI on the host. The container exposes the Firefox desktop through a virtual display and VNC server, making it accessible via http://localhost:5800. Media files, downloads, and browser settings are mounted as volumes to ensure persistence and host-container integration.',
      technologies: ['Docker', 'Firefox', 'RHEL'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_docker-firefox-devops-activity-7354210695804076037-Mxes?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/firefox-docker',
      gradient: 'from-orange-400 via-yellow-500 to-red-600',
      delay: 2000,
      type: 'major',
    },
    {
      id: 12,
      title: 'Docker-in-Docker (DIND)',
      description: 'Docker-in-Docker (DIND) is a technique that allows you to run Docker containers inside another Docker container. I implemented DIND to enable containerized CI/CD environments where pipelines can build, test, and deploy applications without needing Docker installed on the host. This setup is especially useful in automated DevOps workflows, allowing complete isolation and reproducibility of builds. DIND was used in Jenkins pipelines, allowing each job to spin up its own containerized Docker daemon for building and pushing images securely.',
      technologies: ['Docker', 'Docker:dind', 'Jenkins / GitHub Actions', 'RHEL'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_docker-dind-redhat-activity-7354202154993139712-t_10?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/docker-in-docker',
      gradient: 'from-blue-400 via-indigo-500 to-purple-600',
      delay: 2200,
      type: 'major',
    },
    {
      id: 13,
      title: 'Flask Inside Docker',
      description: 'I containerized a Flask web application using Docker to ensure consistent deployment across environments. By running Flask inside Docker, I created a portable, isolated backend service that could be easily integrated into microservices or full-stack projects. This setup supports local development, testing, and production deployment, using Docker volumes, exposed ports, and environment variables for configuration. The Flask app listens on port 5000 inside the container and maps to a host port for external access.',
      technologies: ['Flask (Python)', 'Docker', 'Python3'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-flask-docker-activity-7351942694329384960-lYj3?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/flask-docker',
      gradient: 'from-pink-400 via-rose-500 to-red-600',
      delay: 2400,
      type: 'major',
    },
    {
      id: 14,
      title: 'Menu-Based Project in Docker',
      description: 'I created a menu-driven command-line project, containerized using Docker for portability and platform independence. The menu allows users to perform multiple automated tasks — such as launching EC2 instances, running local/remote scripts, managing files, or configuring services — all through a simple terminal interface. The entire app runs inside a Docker container with all dependencies pre-installed, ensuring it works seamlessly across different systems. This setup is ideal for DevOps automation, infrastructure demos, or teaching tools.',
      technologies: ['Python', 'Docker', 'Dockerfile', 'RHEL'],
      liveUrl: 'https://www.linkedin.com/posts/theraghavtiwari973_python-docker-activity-7351904100420145153-YNnV?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
      githubUrl: 'https://github.com/raghavtiwari974/menu-docker',
      gradient: 'from-yellow-400 via-orange-500 to-red-600',
      delay: 2600,
      type: 'major',
    },
  ];

  // Sort projects so that those with a real liveUrl (not '#' and not a LinkedIn post) appear first
  const sortedProjects = [
    ...projects.filter(p => p.liveUrl && p.liveUrl !== '#' && !p.liveUrl.includes('linkedin.com/posts/theraghavtiwari973')),
    ...projects.filter(p => !p.liveUrl || p.liveUrl === '#' || p.liveUrl.includes('linkedin.com/posts/theraghavtiwari973')),
  ];

  // Sample blogs array for the Blogs tab
  const blogs = [
    {
      id: 1,
      title: 'Why Linux Powers Google, NASA & the Future of Tech ',
      description: 'From Google to NASA, top organizations rely on Linux for its cost-efficiency, unmatched security, customizability, and rock-solid performance. Whether managing data centers or powering rockets, Linux scales with the future.',
      url: 'https://www.linkedin.com/posts/theraghavtiwari973_raghavtiwari974-activity-7348463398738718722-3yT-?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
    },
    {
      id: 2,
      title: 'LLaMA 3 vs DeepSeek V2: Real-World LLM Battle Tested ',
      description: 'I compared Meta’s LLaMA 3 and Alibaba’s DeepSeek V2 on cloud (AWS & Alibaba Cloud) across real-world topics like CRISPR, edge AI, and ISRO. LLaMA impressed with deep reasoning, while DeepSeek excelled in speed and summaries. Both were run with vLLM for optimized inference.',
      url: 'https://www.linkedin.com/posts/theraghavtiwari973_llama-vs-deepseek-llm-activity-7350758674010689537-l5NG?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
    },
    {
      id: 3,
      title: 'LLaMA 3 vs DeepSeek V2 – Real-World LLM Face-Off!',
      description: 'I compared Meta’s LLaMA 3 and Alibaba’s DeepSeek V2 on real-world prompts (like edge AI, philosophy, and ISRO) using cloud GPUs and vLLM. LLaMA 3 shined in reasoning, while DeepSeek delivered fast, clear answers. Dive into my full blog for insights, comparisons, and real outputs.',
      url: 'https://www.linkedin.com/posts/theraghavtiwari973_deploy-both-models-activity-7350766103784026112-m8WL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA',
    },
    {
      id: 4,
      title: ' LLaMA 3 vs DeepSeek — Which LLM Truly Understands Topics Better?',
      description: 'I put Meta’s LLaMA 3 and Alibaba’s DeepSeek V2 head-to-head on real-world topics — from AI and philosophy to tech news. Both ran on cloud GPUs with vLLM for speed. LLaMA 3 stood out for deep, structured answers. DeepSeek delivered faster, concise summaries. Full results in the blog!',
      url: 'https://www.linkedin.com/posts/theraghavtiwari973_raghavtiwari974-activity-7350773634543595521-clj1?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD5_Q10BfGfpFq_Z0Vm1pXSwxJ7evCazSIA'
    },
     
  ];

  const majorProjects = sortedProjects.filter((p) => p.type === 'major');
  const minorProjects = sortedProjects.filter((p) => p.type === 'minor');

  const query = searchQuery.trim().toLowerCase();
  const visibleProjects = (activeTab === 'major' ? majorProjects : minorProjects).filter(
    (p) =>
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.technologies.some((t) => t.toLowerCase().includes(query))
  );
  const visibleBlogs = blogs.filter(
    (b) =>
      !query ||
      b.title.toLowerCase().includes(query) ||
      b.description.toLowerCase().includes(query)
  );

  const folderPath =
    activeTab === 'major'
      ? '~/Portfolio/Projects/Major'
      : activeTab === 'minor'
      ? '~/Portfolio/Projects/Minor'
      : '~/Portfolio/Projects/Blogs';

  return (
    <section id="projects-section" className="bg-gray-900 text-white min-h-full flex flex-col">
      {/* Windows Explorer Address & Search Bar */}
      <div className="bg-gray-800 border-b border-gray-700 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <FolderOpen className="w-4 h-4 text-yellow-300 shrink-0" />
          <span className="text-gray-400 shrink-0">Address:</span>
          <span className="bg-gray-900 px-2.5 py-1 border border-gray-700 text-cyan-300 font-mono truncate">
            {folderPath}
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-gray-900 border border-gray-700 px-2.5 py-1 w-full sm:w-56">
          <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="bg-transparent text-white text-xs outline-none w-full placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Split-Pane Windows Explorer */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0">
        {/* Left Folder Tree */}
        <aside className="md:col-span-3 border-b md:border-b-0 md:border-r border-gray-800 bg-gray-900/80 p-3 flex md:flex-col gap-1.5 overflow-x-auto">
          <p className="text-[11px] font-mono text-gray-400 uppercase px-2 mb-1 hidden md:block">
            Folders
          </p>
          <button
            onClick={() => setActiveTab('major')}
            className={`px-3 py-2 text-left text-xs font-semibold flex items-center justify-between gap-2 border shrink-0 ${
              activeTab === 'major'
                ? 'bg-[#000080]/60 border-cyan-400 text-white'
                : 'bg-gray-800/50 border-gray-800 text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              Major Projects
            </span>
            <span className="text-[10px] font-mono text-cyan-300">{majorProjects.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('minor')}
            className={`px-3 py-2 text-left text-xs font-semibold flex items-center justify-between gap-2 border shrink-0 ${
              activeTab === 'minor'
                ? 'bg-[#000080]/60 border-cyan-400 text-white'
                : 'bg-gray-800/50 border-gray-800 text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileCode2 className="w-3.5 h-3.5 text-cyan-400" />
              Minor Projects
            </span>
            <span className="text-[10px] font-mono text-cyan-300">{minorProjects.length}</span>
          </button>

          <button
            onClick={() => setActiveTab('blogs')}
            className={`px-3 py-2 text-left text-xs font-semibold flex items-center justify-between gap-2 border shrink-0 ${
              activeTab === 'blogs'
                ? 'bg-[#000080]/60 border-cyan-400 text-white'
                : 'bg-gray-800/50 border-gray-800 text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-purple-300" />
              Tech Blogs
            </span>
            <span className="text-[10px] font-mono text-cyan-300">{blogs.length}</span>
          </button>
        </aside>

        {/* Right File Grid */}
        <div className="md:col-span-9 p-4 sm:p-5 overflow-y-auto">
          {activeTab === 'blogs' ? (
            <div className="space-y-3">
              {visibleBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-gray-800/80 border border-gray-700 hover:border-cyan-400 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-yellow-300 shrink-0" />
                      <h3 className="font-bold text-sm sm:text-base text-white">{blog.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300">{blog.description}</p>
                  </div>
                  <a
                    href={blog.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-bold shrink-0 text-center"
                  >
                    Read Blog →
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {visibleProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-800/80 border border-gray-700 hover:border-cyan-400 p-4 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 shrink-0 bg-gradient-to-br ${project.gradient} border border-white/40 flex items-center justify-center`}
                      >
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm sm:text-base text-white leading-snug">
                          {project.title}
                        </h3>
                        <span className="text-[11px] font-mono text-cyan-300 uppercase">
                          {project.type}.exe
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed line-clamp-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 bg-gray-900 border border-gray-700 text-[11px] text-gray-300"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-gray-700/70">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {project.liveUrl === '#' || project.liveUrl.includes('linkedin.com/posts/theraghavtiwari973')
                        ? 'LinkedIn Post'
                        : 'Live Demo'}
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-1.5 bg-gray-900 hover:bg-gray-700 border border-cyan-500/60 text-cyan-300 text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Source Code
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
