# 🧠 AI Kids Learning Platform

A MERN stack application that uses AI to analyze children's profiles and recommend personalized learning activities.

## 📋 Features

- **Parent Registration**: Parents can register their children by providing basic information
- **AI Analysis**: Uses Brain.js neural network to analyze child profiles and generate engagement scores
- **Personalized Recommendations**: Provides activity recommendations based on AI analysis:
  - **Beginner (0-39)**: "Coloring Time", "Puzzle Play"
  - **Intermediate (40-69)**: "Story Builder", "Math Fun"
  - **Advanced (70-100)**: "Science Experiment", "Team Sport"
- **Beautiful Dashboard**: Displays child profile, AI score, and recommended activities
- **Responsive Design**: Works on desktop and mobile devices

## 🏗️ Tech Stack

### Backend

- **Node.js** + **Express.js** - Server framework
- **MongoDB** + **Mongoose** - Database and ODM
- **Brain.js** - Neural network for AI analysis
- **CORS** - Cross-origin resource sharing

### Frontend

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

### AI Model

- **Brain.js Neural Network** with:
  - Input features: age (normalized), interests count, attention issues
  - Hidden layers: [4, 3] neurons
  - Training data: 16 sample cases covering various scenarios
  - Output: engagement score (0-100)

## 📁 Project Structure

```
ai-kids-learning/
├── backend/
│   ├── ai/
│   │   └── aiModel.js          # Brain.js AI model
│   ├── models/
│   │   ├── Kid.js              # Kid MongoDB model
│   │   └── Parent.js           # Parent MongoDB model
│   ├── routes/
│   │   └── kidRoutes.js        # API routes
│   ├── server.js               # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── RegisterKid.jsx # Registration form
│   │   │   └── Dashboard.jsx   # Results dashboard
│   │   ├── App.jsx             # Main React component
│   │   ├── main.jsx            # React entry point
│   │   └── index.css           # Tailwind styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)

### 1. Clone and Setup

```bash
# Navigate to your project directory
cd ai-kids-learning

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Setup

Create a `.env` file in the `backend` directory:

```bash
# backend/.env
MONGODB_URI=mongodb://localhost:27017/ai-kids-learning
PORT=5000
NODE_ENV=development
```

### 3. Start MongoDB

**Option A: Local MongoDB**

```bash
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas**

- Create a MongoDB Atlas account
- Create a cluster and get connection string
- Update `MONGODB_URI` in `.env` file

### 4. Run the Application

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
# Server will start on http://localhost:5000
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
# Frontend will start on http://localhost:3000
```

### 5. Access the Application

Open your browser and navigate to: **http://localhost:3000**

## 📱 Using the Application

### 1. Register a Child

- Fill out the registration form with:
  - Parent information (name, email)
  - Child information (name, age)
  - Child's interests (select multiple)
  - Any challenges or special considerations

### 2. View AI Analysis

- After registration, you'll be redirected to the dashboard
- View the AI-generated engagement score (0-100)
- See personalized activity recommendations
- Review the child's profile and analysis details

### 3. Dashboard Features

- **Score Visualization**: Circular progress indicator with score
- **Activity Recommendations**: Tailored activities based on AI analysis
- **Profile Summary**: Child and parent information
- **Refresh Analysis**: Re-run AI analysis if needed

## 🤖 AI Model Details

The Brain.js neural network considers:

**Inputs:**

- **Age** (normalized 0-1): Younger children typically get lower base scores
- **Interests Count** (0-1): More interests indicate higher engagement potential
- **Attention Issues** (0/1): Attention challenges reduce the engagement score

**Training Logic:**

- Young children (3-7) with attention issues: 25-35% scores
- Young children without issues: 45-60% scores
- Middle age children (8-12): 55-82% scores
- Older children (13-18): 70-95% scores
- Attention issues reduce scores by ~15-20 points

**Output Categories:**

- **Beginner (0-39)**: Simple, foundational activities
- **Intermediate (40-69)**: Interactive, skill-building activities
- **Advanced (70-100)**: Complex, challenging activities

## 🛠️ API Endpoints

### POST `/api/kids`

Register a new child and get AI analysis

```json
{
  "kidName": "John Doe",
  "kidAge": 8,
  "interests": ["reading", "math"],
  "challenges": {
    "hasAttentionIssue": false,
    "hasLearningDifficulty": false,
    "hasMotorSkillsIssue": false
  },
  "parentName": "Jane Doe",
  "parentEmail": "jane@example.com"
}
```

### GET `/api/kids/:id/dashboard`

Get dashboard data for a specific child

### GET `/api/kids`

Get all registered children (development endpoint)

### GET `/health`

Health check endpoint

## 🎨 Styling

The app uses **Tailwind CSS** with:

- Custom color palette (primary blues, secondary greens)
- Responsive design breakpoints
- Custom component classes for buttons and inputs
- Gradient backgrounds and modern card designs

## 🔧 Development

### Backend Scripts

```bash
npm start          # Production server
npm run dev        # Development with nodemon
```

### Frontend Scripts

```bash
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview production build
```

### Testing the AI Model

The AI model automatically runs test cases when the server starts. Check the console output to see sample predictions.

## 🚨 Troubleshooting

### Common Issues

**1. MongoDB Connection Error**

- Ensure MongoDB is running locally
- Check connection string in `.env`
- Verify network access if using MongoDB Atlas

**2. Port Already in Use**

- Change PORT in backend `.env` file
- Update proxy in frontend `vite.config.js`

**3. Module Not Found Errors**

- Run `npm install` in both backend and frontend directories
- Clear `node_modules` and reinstall if needed

**4. CORS Errors**

- Ensure backend server is running on port 5000
- Check Vite proxy configuration

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues or questions:

- Check the troubleshooting section
- Review console logs for error details
- Ensure all dependencies are installed correctly

---

**Happy Learning! 🎓**
