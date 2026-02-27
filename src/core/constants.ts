import { Module } from './types';

export const MODULES: Module[] = [
  {
    id: 'linear-algebra',
    title: 'Linear Algebra for Medics',
    description: 'Understanding vectors and matrices in the context of medical imaging and data.',
    category: 'foundations',
    icon: 'Grid3X3',
    content: `
# Linear Algebra in Medicine

Linear algebra is the language of machine learning. In medicine, it's everywhere:
- **Medical Imaging**: An MRI or CT scan is essentially a large 3D matrix of intensity values.
- **Patient Records**: A patient's history can be represented as a vector of features (age, BP, glucose).

## Vectors
A vector is an ordered list of numbers. In clinical research, a vector might represent a single patient's vital signs:
\x60V = [heart_rate, systolic_bp, diastolic_bp]\x60

## Matrices
A matrix is a grid of numbers. If we have 100 patients, we can stack their vectors to form a matrix where each row is a patient and each column is a feature.

\x60\x60\x60visual-explanation
{
  "type": "matrix-multiplication",
  "title": "Matrix Multiplication in Medicine",
  "prompt": "A professional, minimalist diagram explaining matrix multiplication in a medical context. On the left, a matrix of 'Raw Patient Data'. In the middle, a 'Weight Matrix' representing a diagnostic model. On the right, the resulting vector of 'Diagnostic Scores'. Clean scientific style, indigo and slate colors."
}
\x60\x60\x60

## Vector Spaces
In medicine, we can think of a "Clinical State Space". If we have two vitals (HR and BP), every patient is a point in a 2D plane. With three vitals, they are points in a 3D space.

\x60\x60\x60visual-explanation
{
  "type": "vector-space",
  "title": "Clinical Vector Space (3D)",
  "prompt": "A 3D visualization of a vector space for medical diagnostics. Three axes labeled 'Heart Rate', 'Blood Pressure', and 'Temperature'. Patients are represented as glowing points in this 3D space, with a clear cluster of 'Healthy' patients and a separate cluster of 'At Risk' patients. High-end medical research aesthetic."
}
\x60\x60\x60
    `,
    quiz: [
      {
        id: 'la-q1',
        question: 'If a vector represents a patient\'s vital signs [Heart Rate, Systolic BP, Diastolic BP], what would the vector [72, 120, 80] represent?',
        options: [
          'A single patient with HR 72, SBP 120, and DBP 80',
          'Three different patients with HR 72, SBP 120, and DBP 80 respectively',
          'A matrix of three patients',
          'A scalar value'
        ],
        correctAnswer: 0,
        explanation: 'A vector in this context represents multiple features for a single entity (one patient).'
      },
      {
        id: 'la-q2',
        question: 'In a medical data matrix where rows are patients and columns are features, what does the element at row 5, column 2 represent?',
        options: [
          'The 2nd feature of the 5th patient',
          'The 5th feature of the 2nd patient',
          'The average of all patients for the 2nd feature',
          'The total number of patients'
        ],
        correctAnswer: 0,
        explanation: 'Matrix indexing usually follows (row, column) format, so row 5 is the 5th patient and column 2 is the 2nd feature.'
      },
      {
        id: 'la-q3',
        question: 'Why is an MRI scan considered a matrix (or tensor) in machine learning?',
        options: [
          'Because it is a grid of pixel/voxel intensity values',
          'Because it is a list of patient names',
          'Because it is a single number representing health',
          'Because it is a physical film'
        ],
        correctAnswer: 0,
        explanation: 'Digital images are represented as grids (matrices) of numerical values representing brightness or intensity at each point.'
      }
    ]
  },
  {
    id: 'statistics-basics',
    title: 'Statistical Foundations',
    description: 'Probability, distributions, and p-values in clinical research.',
    category: 'statistics',
    icon: 'BarChart2',
    content: `
# Statistics for ML

Machine learning is often described as "statistics on steroids."

## Normal Distribution
Many biological traits (height, blood pressure) follow a Normal (Gaussian) distribution. Understanding the mean (μ) and standard deviation (σ) is crucial for identifying outliers or abnormal clinical results.

## P-Values and Significance
In medical research, we often use p-values to determine if a new treatment is significantly better than a placebo. In ML, we use similar concepts to evaluate model performance.
    `
  },
  {
    id: 'supervised-learning',
    title: 'Supervised Learning',
    description: 'Predicting outcomes: From regression to classification in diagnostics.',
    category: 'ml-core',
    icon: 'Brain',
    content: `
# Supervised Learning

Supervised learning is like a resident learning from an attending. We provide the "ground truth" (labels).

## Classification
Predicting a category. 
*Example*: Is this skin lesion malignant or benign?

## Regression
Predicting a continuous value.
*Example*: What will this patient's HbA1c be in 6 months based on current lifestyle?
    `
  },
  {
    id: 'medical-imaging-ml',
    title: 'ML in Medical Imaging',
    description: 'How Convolutional Neural Networks (CNNs) "see" X-rays and MRIs.',
    category: 'medical',
    icon: 'Stethoscope',
    content: `
# Computer Vision in Radiology

Deep learning has revolutionized radiology. 

## How it works
1. **Feature Extraction**: The model identifies edges, textures, and shapes.
2. **Pattern Recognition**: It learns that certain patterns correlate with pathologies like pneumonia or tumors.
3. **Decision**: It provides a probability score for the presence of a finding.
    `
  }
];
