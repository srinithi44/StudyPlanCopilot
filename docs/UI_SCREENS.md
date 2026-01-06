# UI Screen Descriptions

Complete descriptions of all user interface screens for StudyPlan Copilot.

---

## Screen 1: Dashboard Home

```
┌─────────────────────────────────────────────────────────┐
│  StudyPlan Copilot                          [Settings]  │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Welcome, Alex! 👋                                       │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Your Courses                                     │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ 📚 Data Structures (CS 201)                      │   │
│  │    Progress: 65% | Next: Sorting Algorithms     │   │
│  │    Exam: Dec 15 | 3 weeks left                  │   │
│  │    [View Plan] [Take Quiz] [Ask Question]        │   │
│  │                                                  │   │
│  │ 🔬 Thermodynamics (PHYS 301)                    │   │
│  │    Progress: 42% | Next: Entropy & 2nd Law      │   │
│  │    Exam: Jan 10 | 5 weeks left                  │   │
│  │    [View Plan] [Take Quiz] [Ask Question]        │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Today's Tasks                                    │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ ✓ Review: Binary Search Trees (30 min)          │   │
│  │    [Completed at 10:30 AM]                       │   │
│  │                                                  │   │
│  │ ⏳ Study: Heap Sort (45 min) [IN PROGRESS]      │   │
│  │    [Start Timer] [Mark Complete]                 │   │
│  │                                                  │   │
│  │ ○ Quiz: Sorting Algorithms (20 min)             │   │
│  │    [Start Quiz]                                  │   │
│  │                                                  │   │
│  │ ○ Read: Ch 5 - Thermodynamics (60 min)          │   │
│  │    [Start] [Reschedule]                          │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Quick Actions                                    │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ [+ Add Course]  [Upload Materials]  [View Plans] │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

**Features:**
- Course cards with progress indicators
- Today's task list with status (completed/in-progress/pending)
- Quick action buttons
- Progress percentages and exam countdown

---

## Screen 2: Study Plan View (Week-by-Week)

```
┌─────────────────────────────────────────────────────────┐
│  Data Structures - Study Plan              [← Back]     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Week 1 (Nov 20 - Nov 26) | 8 hours allocated          │
│  ├─ Topic: Arrays & Lists (2 hrs)                       │
│  │  ├─ Mon, Nov 20: Read Ch 1 (1 hr) [✓]               │
│  │  ├─ Wed, Nov 22: Practice Problems (1 hr) [⏳]      │
│  │  └─ Fri, Nov 24: Quiz (20 min) [○]                  │
│  │                                                      │
│  ├─ Topic: Linked Lists (3 hrs)                         │
│  │  ├─ Tue, Nov 21: Lecture Notes (1 hr) [○]           │
│  │  ├─ Thu, Nov 23: Implementation (1.5 hrs) [○]       │
│  │  └─ Sat, Nov 25: Review (30 min) [○]                │
│  │                                                      │
│  └─ Topic: Stacks & Queues (3 hrs)                      │
│     ├─ Mon, Nov 20: Read Ch 3 (1 hr) [✓]               │
│     ├─ Wed, Nov 22: Code Examples (1 hr) [○]          │
│     └─ Fri, Nov 24: Quiz (1 hr) [○]                     │
│                                                          │
│  Week 2 (Nov 27 - Dec 3) | 8 hours allocated           │
│  ├─ Topic: Trees (4 hrs)                                │
│  │  ├─ Mon: Introduction (1 hr)                         │
│  │  ├─ Wed: Binary Trees (1.5 hrs)                      │
│  │  └─ Fri: BST Operations (1.5 hrs)                    │
│  │                                                      │
│  ├─ Topic: Graphs (2 hrs)                               │
│  │  └─ Tue: Graph Representation (2 hrs)                │
│  │                                                      │
│  └─ Topic: Review Week 1 (2 hrs)                        │
│     └─ Sat: Review Arrays, Lists, Stacks (2 hrs)       │
│                                                          │
│  [← Previous Week]  [Current Week]  [Next Week →]       │
│  [Edit Plan]  [Mark Complete]  [Reschedule]              │
└─────────────────────────────────────────────────────────┘
```

**Features:**
- Week-by-week breakdown
- Task status indicators (✓ completed, ⏳ in-progress, ○ pending)
- Topic grouping with time allocation
- Navigation between weeks
- Quick actions for plan modification

---

## Screen 3: Living Syllabus Mastery Map

```
┌─────────────────────────────────────────────────────────┐
│  Data Structures - Mastery Map            [← Back]      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Legend: 🟢 Strong | 🟡 Medium | 🔴 Weak | ⚪ Unstarted │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Unit 1: Fundamentals                             │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ 🟢 Arrays & Lists                                │   │
│  │    Quiz: 92% | Last quizzed: Nov 20              │   │
│  │    [Review] [Take Quiz Again]                    │   │
│  │                                                  │   │
│  │ 🟡 Linked Lists                                  │   │
│  │    Quiz: 74% | Last quizzed: Nov 22              │   │
│  │    [Review] [Practice]                           │   │
│  │                                                  │   │
│  │ 🟢 Stacks & Queues                               │   │
│  │    Quiz: 88% | Last quizzed: Nov 24              │   │
│  │    [Review]                                      │   │
│  │                                                  │   │
│  │ 🟡 Complexity Analysis                           │   │
│  │    Quiz: 68% | Last quizzed: Nov 18              │   │
│  │    [Review] [Practice]                           │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Unit 2: Advanced Structures                      │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ 🟢 Trees                                         │   │
│  │    Quiz: 85% | Last quizzed: Nov 27              │   │
│  │                                                  │   │
│  │ 🟡 Binary Search Trees                           │   │
│  │    Quiz: 72% | Last quizzed: Nov 29              │   │
│  │    [Needs Review - Scheduled for Dec 1]          │   │
│  │                                                  │   │
│  │ 🔴 Balanced Trees                                │   │
│  │    Quiz: 45% | Last quizzed: Dec 2               │   │
│  │    ⚠️ Weak Mastery - Review sessions added       │   │
│  │    [Practice Now] [View Plan Updates]            │   │
│  │                                                  │   │
│  │ ⚪ Heaps                                         │   │
│  │    Not started | Scheduled: Week 3               │   │
│  │    [View in Plan]                                │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Unit 3: Algorithms                               │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ 🟢 Sorting                                       │   │
│  │    Quiz: 90% | Last quizzed: Dec 1               │   │
│  │                                                  │   │
│  │ 🟡 Searching                                     │   │
│  │    Quiz: 76% | Last quizzed: Nov 30              │   │
│  │                                                  │   │
│  │ ⚪ Dynamic Programming                           │   │
│  │    Not started | Scheduled: Week 4               │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Overall Progress                                 │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ Progress: 65% ████████████░░░░░░░░               │   │
│  │ Exam Readiness: Mostly Ready                      │   │
│  │                                                  │   │
│  │ Topics Strong: 5 | Medium: 3 | Weak: 1           │   │
│  │ Topics Unstarted: 2                              │   │
│  │                                                  │   │
│  │ [View Details] [Adjust Plan] [Practice Weak]     │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

**Features:**
- Color-coded mastery indicators
- Quiz scores and last quizzed dates
- Weak topic warnings with action buttons
- Overall progress bar
- Exam readiness estimate

---

## Screen 4: Quiz Interface

```
┌─────────────────────────────────────────────────────────┐
│  Quiz: Arrays & Lists                    [Exit Quiz]     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Topic: Arrays & Lists                                   │
│  Difficulty: Medium | Time Remaining: 12:34              │
│                                                          │
│  Question 2 of 5                                         │
│  ████████░░░░░░░░░░ 40%                                  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ What is the time complexity of accessing an      │   │
│  │ element in an array by index?                    │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ○ A) O(1)                                              │
│  ○ B) O(n)                                              │
│  ○ C) O(log n)                                          │
│  ○ D) O(n²)                                             │
│                                                          │
│  [Previous]                    [Next Question]          │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Progress: 1/5 answered                            │   │
│  │ [Review Answers] [Submit Quiz]                     │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

**After Submission:**

```
┌─────────────────────────────────────────────────────────┐
│  Quiz Results: Arrays & Lists              [Close]        │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Your Score                                       │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ 80% (4/5 correct)                                │   │
│  │ Mastery Level: 🟢 Strong                         │   │
│  │                                                  │   │
│  │ Great job! You have a strong understanding of    │   │
│  │ this topic.                                      │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Question Review                                  │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ Q1: What is an array?                           │   │
│  │     ✓ Correct: A) Contiguous memory structure   │   │
│  │     Explanation: Arrays store elements...        │   │
│  │                                                  │   │
│  │ Q2: Time complexity of array access?            │   │
│  │     ✓ Correct: A) O(1)                         │   │
│  │     Explanation: Array access is O(1)...        │   │
│  │                                                  │   │
│  │ Q3: What is a linked list?                      │   │
│  │     ✗ Incorrect: You selected B)                │   │
│  │     Correct: A) Dynamic data structure          │   │
│  │     Explanation: Linked lists use nodes...      │   │
│  │                                                  │   │
│  │ Q4: Array vs Linked List                        │   │
│  │     ✓ Correct: C) Arrays have fixed size        │   │
│  │                                                  │   │
│  │ Q5: Best use case for arrays                    │   │
│  │     ✓ Correct: B) Random access needed          │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  [Take Another Quiz] [Review Topic] [View Mastery Map]   │
└─────────────────────────────────────────────────────────┘
```

**Features:**
- Question counter and progress bar
- Timer countdown
- Multiple choice interface
- Review screen with explanations
- Mastery level update
- Action buttons for next steps

---

## Screen 5: Chat Assistant (RAG Q&A)

```
┌─────────────────────────────────────────────────────────┐
│  Ask Question: Data Structures            [← Back]      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Chat History                                     │   │
│  ├──────────────────────────────────────────────────┤   │
│  │                                                  │   │
│  │ You: What is a binary search tree?               │   │
│  │                                                  │   │
│  │ Copilot: A binary search tree (BST) is a binary │   │
│  │ tree data structure where each node has at most │   │
│  │ two children. The left subtree contains values  │   │
│  │ less than the node, while the right subtree     │   │
│  │ contains values greater than the node.           │   │
│  │                                                  │   │
│  │ Sources:                                         │   │
│  │ 1. Lecture Notes (Page 5): "Binary search       │   │
│  │    trees are hierarchical data structures..."    │   │
│  │ 2. Textbook Chapter 3 (Page 42): "BSTs enable   │   │
│  │    efficient search operations..."               │   │
│  │                                                  │   │
│  │ Confidence: High                                 │   │
│  │                                                  │   │
│  │ ────────────────────────────────────────────────│   │
│  │                                                  │   │
│  │ You: How do I implement a BST insertion?        │   │
│  │                                                  │   │
│  │ Copilot: [Generating answer...]                 │   │
│  │                                                  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Type your question...                            │   │
│  │ [Send] [Clear]                                   │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  💡 Tips: Ask about concepts, implementations, or      │
│  exam topics. Answers are based on your uploaded       │
│  course materials only.                                 │
└─────────────────────────────────────────────────────────┘
```

**Features:**
- Chat interface with message history
- Citation display with source links
- Confidence indicators
- Loading states
- Context-aware responses

---

## Screen 6: Material Upload

```
┌─────────────────────────────────────────────────────────┐
│  Upload Materials: Data Structures        [← Back]      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Uploaded Materials                               │   │
│  ├──────────────────────────────────────────────────┤   │
│  │                                                  │   │
│  │ 📄 syllabus.pdf                                  │   │
│  │    Type: Syllabus | Pages: 8                    │   │
│  │    Status: ✓ Processed | Uploaded: Nov 20       │   │
│  │    [View] [Delete]                               │   │
│  │                                                  │   │
│  │ 📄 lecture_notes_week1.pdf                       │   │
│  │    Type: Notes | Pages: 15                       │   │
│  │    Status: ✓ Processed | Uploaded: Nov 21       │   │
│  │    [View] [Delete]                               │   │
│  │                                                  │   │
│  │ 📄 textbook_ch3.pdf                              │   │
│  │    Type: Textbook | Pages: 42                    │   │
│  │    Status: ⏳ Processing... (45%)                │   │
│  │    [Cancel]                                      │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Upload New Material                              │   │
│  ├──────────────────────────────────────────────────┤   │
│  │                                                  │   │
│  │ [📁 Choose File] or drag and drop                │   │
│  │                                                  │   │
│  │ Material Type:                                   │   │
│  │ ○ Syllabus                                       │   │
│  │ ○ Lecture Notes                                  │   │
│  │ ● Textbook                                       │   │
│  │ ○ Past Exam                                      │   │
│  │                                                  │   │
│  │ [Upload]                                         │   │
│  │                                                  │   │
│  │ Supported formats: PDF (max 50MB)                │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

**Features:**
- File upload with drag-and-drop
- Material type selection
- Processing status indicators
- File management (view/delete)
- Progress bars for large files

---

## Screen 7: Settings & Profile

```
┌─────────────────────────────────────────────────────────┐
│  Settings                                [← Back]       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Profile                                          │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ Name: Alex Student                               │   │
│  │ Email: alex@university.edu                       │   │
│  │                                                  │   │
│  │ [Edit Profile]                                   │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Study Preferences                                │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ Default Weekly Hours: [8] hours                  │   │
│  │ Default Target Grade: [A ▼]                      │   │
│  │                                                  │   │
│  │ Notification Settings:                           │   │
│  │ ☑ Daily study reminders                          │   │
│  │ ☑ Quiz completion alerts                         │   │
│  │ ☐ Weekly progress reports                        │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Data & Privacy                                   │   │
│  ├──────────────────────────────────────────────────┤   │
│  │ [Export My Data]                                 │   │
│  │ [Delete Account]                                 │   │
│  │                                                  │   │
│  │ Privacy: All data is stored locally and          │   │
│  │ encrypted. No personal information is shared.    │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  [Save Changes] [Cancel]                                │
└─────────────────────────────────────────────────────────┘
```

---

## Responsive Design Notes

- **Mobile**: Stack cards vertically, collapsible sections
- **Tablet**: 2-column layout for course cards
- **Desktop**: Full-width layout with sidebars

---

## Color Scheme

- **Strong Mastery**: Green (#10B981)
- **Medium Mastery**: Yellow (#F59E0B)
- **Weak Mastery**: Red (#EF4444)
- **Unstarted**: Gray (#6B7280)
- **Primary**: Blue (#3B82F6)
- **Background**: White/Light Gray (#F9FAFB)

