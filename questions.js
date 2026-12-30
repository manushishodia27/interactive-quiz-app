// Add your own questions here. "answer" is the position of the right option, starting at 0.
const QUESTIONS = {
  'Web Development': [
    { q: 'What does HTML stand for?', options: ['HyperText Markup Language', 'HighText Machine Language', 'HyperTransfer Markup Language', 'Home Tool Markup Language'], answer: 0 },
    { q: 'Which CSS property changes the text colour?', options: ['font-color', 'color', 'text-style', 'foreground'], answer: 1 },
    { q: 'Which keyword declares a constant in JavaScript?', options: ['var', 'let', 'const', 'static'], answer: 2 },
    { q: 'Which HTTP status code means "Not Found"?', options: ['200', '301', '500', '404'], answer: 3 },
    { q: 'What does DOM stand for?', options: ['Document Object Model', 'Data Object Management', 'Digital Output Method', 'Document Order Map'], answer: 0 },
    { q: 'Which method turns a JSON string into an object?', options: ['JSON.stringify', 'JSON.parse', 'JSON.object', 'JSON.read'], answer: 1 },
  ],
  'Computer Science': [
    { q: 'Which data structure works on First In, First Out?', options: ['Stack', 'Tree', 'Queue', 'Graph'], answer: 2 },
    { q: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n^2)', 'O(1)'], answer: 1 },
    { q: 'Which SQL command reads data from a table?', options: ['GET', 'OPEN', 'READ', 'SELECT'], answer: 3 },
    { q: 'Which layer of the OSI model does routing?', options: ['Network', 'Transport', 'Session', 'Physical'], answer: 0 },
    { q: 'How many bits are in one byte?', options: ['4', '8', '16', '32'], answer: 1 },
    { q: 'Which of these is an operating system?', options: ['Oracle', 'Python', 'Linux', 'Chrome'], answer: 2 },
  ],
  'General Knowledge': [
    { q: 'What is the capital of India?', options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'], answer: 1 },
    { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Mars', 'Saturn'], answer: 2 },
    { q: 'How many continents are there in the common seven-continent model?', options: ['5', '6', '8', '7'], answer: 3 },
    { q: 'Which gas do plants absorb from the air?', options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], answer: 0 },
    { q: 'What is the largest ocean?', options: ['Atlantic', 'Pacific', 'Indian', 'Arctic'], answer: 1 },
    { q: 'Who wrote the Indian national anthem?', options: ['Bankim Chandra Chatterjee', 'Sarojini Naidu', 'Rabindranath Tagore', 'Premchand'], answer: 2 },
  ],
};
