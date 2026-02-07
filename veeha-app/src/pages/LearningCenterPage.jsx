import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import './LearningCenterPage.css';

const LearningCenterPage = () => {
  const [courses] = useState([
    {
      id: 1,
      title: 'Loan Basics',
      description: 'Learn the fundamentals of loans, interest rates, and repayment options',
      duration: '20 mins',
      progress: 60,
      category: 'Beginner'
    },
    {
      id: 2,
      title: 'EMI Planning',
      description: 'Master EMI calculations and plan your monthly payments effectively',
      duration: '25 mins',
      progress: 30,
      category: 'Intermediate'
    },
    {
      id: 3,
      title: 'Become Certified Consultant',
      description: 'Advanced course for agents to become certified loan consultants',
      duration: '45 mins',
      progress: 10,
      category: 'Advanced'
    }
  ]);

  const handleCourseClick = (courseId) => {
    // In a real app, this would navigate to the course detail page
    alert(`Opening course: ${courses.find(c => c.id === courseId)?.title}`);
  };

  return (
    <div className="learning-center-page">
      <div className="container">
        <h1 className="page-title">Learning Center</h1>
        <p className="page-subtitle">Enhance your financial knowledge and skills</p>
        
        <div className="courses-grid">
          {courses.map(course => (
            <Card key={course.id} className="course-card">
              <div className="course-header">
                <h3>{course.title}</h3>
                <span className={`category-badge category-${course.category.toLowerCase()}`}>
                  {course.category}
                </span>
              </div>
              
              <p className="course-description">{course.description}</p>
              
              <div className="course-meta">
                <span className="duration">⏱️ {course.duration}</span>
              </div>
              
              <div className="progress-section">
                <div className="progress-label">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <Button 
                variant="primary" 
                size="large" 
                className="w-100"
                onClick={() => handleCourseClick(course.id)}
              >
                {course.progress > 0 ? 'Continue Learning' : 'Start Learning'}
              </Button>
            </Card>
          ))}
        </div>
        
        <div className="learning-actions">
          <Link to="/dashboard" className="btn btn-outline btn-large">
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LearningCenterPage;