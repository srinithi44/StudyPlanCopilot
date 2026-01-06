# Demo Flows

Complete user journey demonstrations for two courses, showcasing all core features of StudyPlan Copilot.

---

## Demo Flow 1: Data Structures (CS 201)

### Course Setup
- **Course**: Data Structures (CS 201)
- **Student**: Alex (synthetic profile)
- **Target Grade**: A
- **Exam Date**: December 15, 2024
- **Weekly Study Hours**: 8 hours
- **Timeline**: 3 weeks to exam

---

### Step 1: Course Creation & Material Upload

**Action**: Alex creates a new course and uploads materials.

1. **Create Course**
   - Navigate to Dashboard
   - Click "+ Add Course"
   - Enter:
     - Name: "Data Structures"
     - Description: "CS 201 - Introduction to Data Structures"
     - Target Grade: A
     - Exam Date: Dec 15, 2024
     - Weekly Hours: 8
   - Click "Create"

2. **Upload Syllabus**
   - Click "Upload Materials"
   - Select `syllabus.pdf` (8 pages)
   - Type: Syllabus
   - Upload
   - Status: Processing → Processed ✓

3. **Upload Additional Materials**
   - Upload `lecture_notes_week1.pdf` (15 pages, Type: Notes)
   - Upload `textbook_ch3.pdf` (42 pages, Type: Textbook)
   - Upload `past_exam_2023.pdf` (6 pages, Type: Exam)
   - All materials processed successfully

**System Response**:
- Course created with ID: `course_001`
- 4 materials uploaded and processed
- Text extracted and chunked
- Embeddings generated for RAG
- Vector store updated

---

### Step 2: Study Plan Generation

**Action**: System generates personalized study plan.

1. **Trigger Generation**
   - Click "Generate Study Plan"
   - System analyzes syllabus topics

2. **Plan Created**
   - **Week 1** (Nov 20-26):
     - Arrays & Lists (2 hrs)
     - Linked Lists (3 hrs)
     - Stacks & Queues (3 hrs)
   - **Week 2** (Nov 27-Dec 3):
     - Trees (4 hrs)
     - Graphs (2 hrs)
     - Review Week 1 (2 hrs)
   - **Week 3** (Dec 4-10):
     - Sorting Algorithms (3 hrs)
     - Searching Algorithms (2 hrs)
     - Dynamic Programming (2 hrs)
     - Final Review (1 hr)

**System Logic**:
- Parsed syllabus → 10 topics identified
- Dependency graph built (Arrays → Lists → Trees)
- Topological sort applied
- Hours allocated based on complexity
- Spaced repetition reviews scheduled

---

### Step 3: Complete Week 1 Tasks

**Action**: Alex follows the plan and completes tasks.

**Day 1 (Monday, Nov 20)**:
- ✓ Read Ch 1 - Arrays (1 hr) [Completed]
- ✓ Read Ch 3 - Stacks & Queues (1 hr) [Completed]

**Day 2 (Tuesday, Nov 21)**:
- ✓ Lecture Notes - Linked Lists (1 hr) [Completed]

**Day 3 (Wednesday, Nov 22)**:
- ✓ Practice Problems - Arrays (1 hr) [Completed]
- ○ Code Examples - Stacks (1 hr) [Pending]

**Day 4 (Thursday, Nov 23)**:
- ✓ Implementation - Linked Lists (1.5 hrs) [Completed]

**Day 5 (Friday, Nov 24)**:
- ✓ Quiz: Arrays & Lists (20 min) [Completed]
  - Score: 92%
  - Mastery: Strong 🟢
  - System updates mastery map

**System Updates**:
- Task completion tracked
- Progress: 25% → 30%
- Mastery map updated: Arrays & Lists → Strong

---

### Step 4: Missed Study Days & Plan Adjustment

**Action**: Alex misses 2 days (Saturday-Sunday), system adjusts plan.

**Scenario**:
- Saturday, Nov 25: Missed review task
- Sunday, Nov 26: Missed study session

**System Response**:
1. **Detection**: System detects missed days on Monday
2. **Reflection Loop Triggered**:
   - Calculates remaining hours: 16 hrs
   - Remaining weeks: 2
   - Available hours: 16 hrs (2 weeks × 8 hrs)
   - Status: No compression needed
3. **Rescheduling**:
   - Missed tasks moved to Week 2, Day 1
   - Plan updated automatically
   - Notification: "Plan adjusted for missed days"

**Updated Plan**:
- Week 2, Day 1 now includes:
  - Review: Arrays & Lists (30 min) [Rescheduled]
  - Original Week 2 tasks shifted slightly

---

### Step 5: RAG-Powered Question Answering

**Action**: Alex asks questions about course materials.

**Question 1**: "What is a binary search tree?"

**System Process**:
1. Query embedding generated
2. Semantic search in vector store (top-5 chunks)
3. Retrieved chunks:
   - Lecture Notes, Page 5: "Binary search trees are hierarchical..."
   - Textbook Ch 3, Page 42: "BSTs enable efficient search..."
4. LLM synthesis with citations
5. Response generated

**Response**:
```
A binary search tree (BST) is a binary tree data structure where 
each node has at most two children. The left subtree contains 
values less than the node, while the right subtree contains 
values greater than the node.

Sources:
1. Lecture Notes (Page 5): "Binary search trees are hierarchical 
   data structures that maintain sorted order..."
2. Textbook Chapter 3 (Page 42): "BSTs enable efficient search 
   operations with O(log n) average case complexity..."

Confidence: High
```

**Question 2**: "How do I implement BST insertion?"

**Response** (with code example from materials):
```
BST insertion follows a recursive pattern:
1. If tree is empty, create new node as root
2. Compare value with current node
3. If smaller, go left; if larger, go right
4. Recursively insert in appropriate subtree

[Code example from Textbook, Page 45]

Sources:
1. Textbook Chapter 3 (Page 45): "Insertion algorithm..."
2. Lecture Notes (Page 7): "Recursive BST insertion..."

Confidence: High
```

---

### Step 6: Low Quiz Score & Adaptive Rescheduling

**Action**: Alex takes quiz on Trees, scores low.

**Quiz on Trees** (Week 2, Day 3):
- Topic: Trees
- Difficulty: Medium
- Questions: 5
- Score: 45% (2/5 correct)
- Mastery: Weak 🔴

**System Reflection Loop**:
1. **Assessment**: Score < 60% → Weak mastery
2. **Analysis**: Topic needs reinforcement
3. **Action**:
   - Additional review sessions added:
     - Week 2, Day 5: Review Trees (1 hr)
     - Week 3, Day 2: Review Trees (1 hr)
   - Related topics checked:
     - Binary Search Trees (prerequisite) → Moved earlier
   - Plan updated automatically

**Notification**:
```
⚠️ Weak Mastery Detected: Trees (45%)

Your study plan has been updated:
- Review sessions added for Trees
- Binary Search Trees moved earlier in schedule
- Additional practice recommended

[View Updated Plan] [Practice Now]
```

**Updated Mastery Map**:
- Trees: Strong → Weak 🔴
- System highlights weak topic in red

---

### Step 7: Final Week & Exam Readiness

**Action**: Alex reviews progress before exam.

**Week 3 Progress**:
- Completed: 8/10 topics
- Mastery Distribution:
  - Strong: 5 topics 🟢
  - Medium: 2 topics 🟡
  - Weak: 1 topic 🔴 (Trees)
  - Unstarted: 2 topics ⚪

**System Assessment**:
- Overall Progress: 65%
- Exam Readiness: "Mostly Ready"
- Recommendations:
  - Focus on weak topic: Trees
  - Review medium topics: Linked Lists, Searching
  - Quick review of strong topics recommended

**Final Actions**:
- Alex takes practice quiz on Trees → 78% (improved)
- Mastery updated: Weak → Medium 🟡
- System adjusts: Reduces review frequency
- Exam readiness: "Ready" ✅

---

## Demo Flow 2: Thermodynamics (PHYS 301)

### Course Setup
- **Course**: Thermodynamics (PHYS 301)
- **Student**: Alex (same profile)
- **Target Grade**: B
- **Exam Date**: January 10, 2025
- **Weekly Study Hours**: 10 hours
- **Timeline**: 5 weeks to exam

---

### Step 1: Material Upload

**Materials Uploaded**:
1. `thermodynamics_syllabus.pdf` (10 pages)
2. `lecture_notes_ch1-5.pdf` (60 pages)
3. `textbook_fundamentals.pdf` (120 pages)
4. `past_exams_2022-2023.pdf` (20 pages)

**Processing**:
- All materials processed
- 210 pages total
- ~800 chunks created
- Embeddings generated
- Vector store populated

---

### Step 2: Study Plan Generation

**Generated Plan** (5 weeks, 10 hrs/week):

**Week 1** (Dec 6-12):
- Introduction to Thermodynamics (3 hrs)
- Temperature & Heat (3 hrs)
- First Law of Thermodynamics (4 hrs)

**Week 2** (Dec 13-19):
- Entropy & Second Law (5 hrs)
- Heat Engines (3 hrs)
- Review Week 1 (2 hrs)

**Week 3** (Dec 20-26):
- Thermodynamic Potentials (4 hrs)
- Phase Transitions (4 hrs)
- Review Week 2 (2 hrs)

**Week 4** (Dec 27-Jan 2):
- Chemical Thermodynamics (5 hrs)
- Statistical Mechanics Intro (3 hrs)
- Review Weeks 1-3 (2 hrs)

**Week 5** (Jan 3-9):
- Final Review (5 hrs)
- Past Exam Practice (3 hrs)
- Weak Topic Reinforcement (2 hrs)

---

### Step 3: Quiz on Entropy & Low Score

**Action**: Alex takes quiz on Entropy (Week 2).

**Quiz Results**:
- Topic: Entropy & Second Law
- Score: 45% (2.25/5)
- Mastery: Weak 🔴

**System Response**:
1. **Immediate Actions**:
   - Mastery updated: Weak
   - Review sessions scheduled:
     - Week 2, Day 6: Review Entropy (1.5 hrs)
     - Week 3, Day 3: Review Entropy (1 hr)
     - Week 4, Day 2: Review Entropy (1 hr)
2. **Prerequisite Check**:
   - First Law of Thermodynamics (prerequisite)
   - System verifies: Already completed, mastery: Medium
   - Recommendation: Review First Law before continuing
3. **Plan Adjustment**:
   - Week 3 topics slightly compressed
   - Additional time allocated to Entropy

**User Experience**:
- Notification: "Weak mastery detected"
- Plan automatically updated
- Mastery map shows Entropy in red
- Review tasks added to calendar

---

### Step 4: RAG Question on Second Law

**Question**: "Explain the second law of thermodynamics"

**System Process**:
1. Query: "second law of thermodynamics"
2. Retrieval: Top-5 chunks from textbook and lecture notes
3. Synthesis: LLM generates comprehensive answer
4. Citations: Multiple sources cited

**Response**:
```
The second law of thermodynamics states that the total entropy 
of an isolated system always increases over time, approaching 
a maximum value at equilibrium. It implies that heat cannot 
spontaneously flow from a colder body to a hotter body, and 
that no process is 100% efficient.

Mathematically, for a reversible process: dS = dQ_rev / T
For an isolated system: ΔS ≥ 0

Sources:
1. Textbook Fundamentals (Page 142): "The second law 
   establishes the direction of spontaneous processes..."
2. Lecture Notes Ch 2 (Page 8): "Entropy is a measure of 
   disorder, and the second law states that disorder 
   increases..."
3. Textbook Fundamentals (Page 145): "Heat engines cannot 
   achieve 100% efficiency due to the second law..."

Confidence: High
```

**Follow-up Question**: "What are practical applications?"

**Response** (with examples from materials):
- Heat engines and efficiency limits
- Refrigeration cycles
- Entropy in chemical reactions
- [Citations from textbook and lecture notes]

---

### Step 5: Mastery Map Visualization

**Action**: Alex views mastery map for Thermodynamics.

**Mastery Distribution**:
- **Strong 🟢** (3 topics):
  - Introduction to Thermodynamics (88%)
  - Temperature & Heat (85%)
  - First Law (82%)
- **Medium 🟡** (2 topics):
  - Heat Engines (72%)
  - Phase Transitions (68%)
- **Weak 🔴** (1 topic):
  - Entropy & Second Law (45%) ⚠️
- **Unstarted ⚪** (4 topics):
  - Thermodynamic Potentials
  - Chemical Thermodynamics
  - Statistical Mechanics
  - Final Review

**Visualization**:
- Color-coded syllabus map
- Progress bar: 42% overall
- Exam readiness: "Needs more study"
- Recommendations panel:
  - Focus on Entropy (weak)
  - Review medium topics
  - Start unstarted topics soon

---

### Step 6: Adaptive Plan Updates

**Scenario**: Alex improves on Entropy after reviews.

**Week 3 Actions**:
- Completes review sessions on Entropy
- Takes practice quiz: 78% (improved from 45%)
- Mastery updated: Weak → Medium 🟡

**System Response**:
1. **Mastery Update**:
   - EMA calculation: 45% → 62% (medium threshold)
   - Mastery level: Medium
2. **Plan Adjustment**:
   - Reduces review frequency (from 3 to 1 session/week)
   - Maintains one review in Week 4
   - Frees up time for other topics
3. **Notification**:
   ```
   ✅ Improvement Detected: Entropy (78%)
   
   Mastery updated: Weak → Medium
   Review frequency reduced
   Keep up the good work!
   ```

---

### Step 7: Final Preparation

**Week 5 Actions**:
- Completes all topics
- Takes comprehensive practice exam
- Final mastery distribution:
  - Strong: 6 topics
  - Medium: 3 topics
  - Weak: 1 topic (Chemical Thermodynamics)

**System Assessment**:
- Overall Progress: 85%
- Exam Readiness: "Ready" ✅
- Final recommendations:
  - Quick review of Chemical Thermodynamics
  - Practice past exams
  - Review formula sheet

**Exam Day**:
- Alex feels prepared
- All weak topics addressed
- Study plan completed successfully

---

## Key Features Demonstrated

### ✅ Multi-Step Planning
- Syllabus parsing → Dependency graph → Week allocation → Daily tasks

### ✅ Tool Use
- PDF retrieval for RAG
- Quiz generation
- Automatic scheduling

### ✅ Memory
- Progress tracking
- Weak topic recall
- Historical quiz scores

### ✅ Reflection Loops
- Plan updates on missed days
- Adaptive rescheduling on low scores
- Mastery-based review frequency

### ✅ RAG with Citations
- Semantic search in course materials
- LLM synthesis with source attribution
- Confidence scoring

---

## Success Metrics

**Data Structures Course**:
- 10 topics covered
- 65% overall progress
- 5 strong, 3 medium, 1 weak, 2 unstarted
- Exam readiness: Ready

**Thermodynamics Course**:
- 10 topics covered
- 85% overall progress
- 6 strong, 3 medium, 1 weak
- Exam readiness: Ready

Both courses demonstrate adaptive planning, mastery tracking, and RAG-powered assistance working together seamlessly.

