# Study Planning & Mastery Algorithms

This document describes the core algorithms powering StudyPlan Copilot's adaptive planning and mastery tracking systems.

---

## 1. Study Plan Generation Algorithm

### Overview
Generates a personalized week-by-week study plan from syllabus topics, considering dependencies, available time, and target goals.

### Pseudocode

```pseudocode
ALGORITHM GenerateStudyPlan(syllabus, availableHours, targetGrade, examDate)
INPUT:
  - syllabus: List of topics with prerequisites
  - availableHours: Weekly study hours
  - targetGrade: Target grade (A/B/C)
  - examDate: Date of exam
OUTPUT:
  - weeklyPlan: List of weeks with topics and daily tasks

BEGIN
  // Step 1: Parse syllabus and build dependency graph
  topics = ParseSyllabus(syllabus)
  graph = BuildDependencyGraph(topics)
  
  // Step 2: Topological sort to determine learning order
  orderedTopics = TopologicalSort(graph)
  
  // Step 3: Estimate hours per topic based on complexity
  FOR each topic IN orderedTopics:
    complexity = EstimateComplexity(topic)  // 1-5 scale
    estimatedHours = complexity * 2  // Base multiplier
    topic.hours = estimatedHours
  END FOR
  
  // Step 4: Allocate topics to weeks
  weeksAvailable = DaysUntilExam(examDate) / 7
  totalHoursNeeded = SUM(topic.hours for all topics)
  
  IF totalHoursNeeded > weeksAvailable * availableHours:
    // Compress: prioritize high-weight topics
    FOR each topic IN orderedTopics:
      weight = CalculateWeight(topic, targetGrade)
      topic.hours = MIN(topic.hours, weight * availableHours)
    END FOR
  END IF
  
  // Step 5: Distribute topics across weeks
  weeklyPlan = []
  currentWeek = 1
  hoursUsedThisWeek = 0
  
  FOR each topic IN orderedTopics:
    IF hoursUsedThisWeek + topic.hours > availableHours:
      currentWeek += 1
      hoursUsedThisWeek = 0
    END IF
    
    weeklyPlan[currentWeek].topics.ADD(topic)
    hoursUsedThisWeek += topic.hours
  END FOR
  
  // Step 6: Generate daily tasks
  FOR each week IN weeklyPlan:
    dailyTasks = BreakIntoDaily(week.topics, availableHours)
    week.tasks = dailyTasks
  END FOR
  
  // Step 7: Add review cycles (spaced repetition)
  FOR each week IN weeklyPlan:
    FOR each topic IN week.topics:
      reviewWeeks = [week + 2, week + 4, week + 8]
      FOR each reviewWeek IN reviewWeeks:
        IF reviewWeek <= weeksAvailable:
          weeklyPlan[reviewWeek].tasks.ADD(ReviewTask(topic))
        END IF
      END FOR
    END FOR
  END FOR
  
  RETURN weeklyPlan
END
```

### Implementation Details

**Dependency Graph Building**
```python
def build_dependency_graph(topics):
    graph = {topic.name: [] for topic in topics}
    
    for topic in topics:
        for prereq in topic.prerequisites:
            if prereq in graph:
                graph[prereq].append(topic.name)
    
    return graph
```

**Topological Sort**
```python
def topological_sort(graph):
    in_degree = {node: 0 for node in graph}
    
    for node in graph:
        for neighbor in graph[node]:
            in_degree[neighbor] += 1
    
    queue = [node for node in in_degree if in_degree[node] == 0]
    result = []
    
    while queue:
        node = queue.pop(0)
        result.append(node)
        
        for neighbor in graph[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    return result
```

**Complexity Estimation**
```python
def estimate_complexity(topic):
    factors = {
        'page_count': topic.pages / 100,  # Normalize
        'prerequisite_count': len(topic.prerequisites),
        'keyword_density': count_keywords(topic.description)
    }
    
    complexity = (
        factors['page_count'] * 0.4 +
        factors['prerequisite_count'] * 0.3 +
        factors['keyword_density'] * 0.3
    )
    
    return min(max(complexity, 1), 5)  # Clamp to 1-5
```

**Weight Calculation**
```python
def calculate_weight(topic, target_grade):
    base_weight = 1.0
    
    # Higher weight for topics mentioned in exam prep
    if topic.in_exam_prep:
        base_weight *= 1.5
    
    # Grade-based weighting
    grade_multipliers = {
        'A': 1.2,
        'B': 1.0,
        'C': 0.8
    }
    base_weight *= grade_multipliers.get(target_grade, 1.0)
    
    return base_weight
```

---

## 2. Plan Update on Missed Days

### Algorithm

```pseudocode
ALGORITHM UpdatePlanOnMissedDay(plan, missedDays, currentWeek)
INPUT:
  - plan: Current study plan
  - missedDays: Number of consecutive missed days
  - currentWeek: Current week number
OUTPUT:
  - updatedPlan: Adjusted plan

BEGIN
  // Compress remaining weeks
  remainingWeeks = plan.totalWeeks - currentWeek
  remainingHours = SUM(plan[currentWeek:].hours)
  
  IF remainingHours > remainingWeeks * availableHours:
    // Redistribute: reduce low-priority topics
    FOR each topic IN plan[currentWeek:]:
      IF topic.priority == "low":
        topic.hours = MAX(topic.hours * 0.7, minimumHours)
      END IF
    END FOR
  END IF
  
  // Reschedule missed tasks to next available slots
  missedTasks = plan[currentWeek].tasks[0:missedDays]
  FOR each task IN missedTasks:
    InsertIntoNextAvailableSlot(task, plan)
  END FOR
  
  RETURN plan
END
```

### Implementation

```python
def update_plan_missed_days(plan, missed_days, current_week):
    # Calculate compression needed
    remaining_weeks = plan.total_weeks - current_week
    remaining_hours = sum(
        sum(topic.hours for topic in week.topics)
        for week in plan.weeks[current_week:]
    )
    
    available_hours = remaining_weeks * plan.weekly_hours
    
    if remaining_hours > available_hours:
        # Compress low-priority topics
        for week in plan.weeks[current_week:]:
            for topic in week.topics:
                if topic.priority == "low":
                    topic.hours = max(topic.hours * 0.7, 1.0)
    
    # Reschedule missed tasks
    missed_tasks = plan.weeks[current_week].tasks[:missed_days]
    plan.weeks[current_week].tasks = plan.weeks[current_week].tasks[missed_days:]
    
    # Insert into next available slots
    for task in missed_tasks:
        insert_into_next_slot(task, plan, current_week)
    
    return plan
```

---

## 3. Plan Update on Low Quiz Score

### Algorithm

```pseudocode
ALGORITHM UpdatePlanOnLowQuizScore(plan, topic, score, currentWeek)
INPUT:
  - plan: Current study plan
  - topic: Topic with low quiz score
  - score: Quiz score (0-100)
  - currentWeek: Current week
OUTPUT:
  - updatedPlan: Adjusted plan

BEGIN
  IF score < 60:
    mastery = "weak"
    additionalHours = topic.hours * 1.5
  ELSE IF score < 80:
    mastery = "medium"
    additionalHours = topic.hours * 1.2
  ELSE:
    mastery = "strong"
    additionalHours = 0
  END IF
  
  // Increase review frequency for weak topics
  IF mastery == "weak":
    FOR each futureWeek IN plan[currentWeek+1:]:
      futureWeek.tasks.ADD(ReviewTask(topic, difficulty="hard"))
    END FOR
    
    // Move related topics earlier if not yet studied
    relatedTopics = GetPrerequisites(topic)
    FOR each related IN relatedTopics:
      IF related NOT IN completedTopics:
        MoveTopicEarlier(plan, related, 2 weeks)
      END IF
    END FOR
  END IF
  
  RETURN plan
END
```

### Implementation

```python
def update_plan_low_quiz(plan, topic, score, current_week):
    if score < 60:
        mastery = "weak"
        additional_hours = topic.hours * 1.5
    elif score < 80:
        mastery = "medium"
        additional_hours = topic.hours * 1.2
    else:
        mastery = "strong"
        additional_hours = 0
    
    if mastery == "weak":
        # Add review sessions
        for week in plan.weeks[current_week + 1:]:
            review_task = create_review_task(topic, difficulty="hard")
            week.tasks.append(review_task)
        
        # Check prerequisites
        related_topics = get_prerequisites(topic)
        for related in related_topics:
            if not is_completed(related, plan, current_week):
                move_topic_earlier(plan, related, weeks_ahead=2)
    
    return plan
```

---

## 4. Mastery Tracking Algorithm

### Exponential Moving Average (EMA)

```python
def update_mastery_ema(previous_ema, current_score, alpha=0.3):
    """
    Calculate exponential moving average for mastery tracking.
    
    alpha: Weight for new score (0-1)
    Higher alpha = more weight on recent performance
    """
    if previous_ema is None:
        return current_score
    
    ema = (alpha * current_score) + ((1 - alpha) * previous_ema)
    return ema
```

### Mastery Level Mapping

```python
def score_to_mastery(score):
    """Convert numeric score to mastery level."""
    if score >= 80:
        return 'strong'
    elif score >= 60:
        return 'medium'
    else:
        return 'weak'
```

### Spaced Repetition Intervals

```python
def calculate_next_review(mastery_level, last_review_date):
    """Calculate next review date using spaced repetition."""
    intervals = {
        'strong': 30,    # Review in 30 days
        'medium': 7,     # Review in 7 days
        'weak': 2        # Review in 2 days
    }
    
    days = intervals.get(mastery_level, 7)
    return last_review_date + timedelta(days=days)
```

### Reinforcement Detection

```python
def should_reinforce(history, current_score):
    """Determine if topic needs reinforcement."""
    if not history:
        return False
    
    last_score = history[-1]['score']
    
    # Declining trend
    if current_score < last_score - 10:
        return True
    
    # Low absolute score
    if current_score < 60:
        return True
    
    # Time since last review
    last_review = history[-1]['date']
    days_since = (datetime.now() - last_review).days
    if days_since > 14:
        return True
    
    return False
```

---

## 5. Quiz Generation Algorithm

### Difficulty Scaling

```python
def generate_quiz_questions(topic, difficulty, question_count):
    """Generate adaptive quiz questions."""
    base_context = retrieve_topic_content(topic)
    
    questions = []
    for i in range(question_count):
        # Alternate question types
        q_type = 'mcq' if i % 2 == 0 else 'short_answer'
        
        question = generate_question(
            context=base_context,
            type=q_type,
            difficulty=difficulty
        )
        questions.append(question)
    
    return questions
```

### Question Difficulty Adjustment

```python
def adjust_difficulty(base_question, difficulty):
    """Adjust question complexity based on difficulty level."""
    adjustments = {
        'easy': {
            'vocabulary': 'simple',
            'concept_depth': 'surface',
            'distractor_quality': 'obvious'
        },
        'medium': {
            'vocabulary': 'moderate',
            'concept_depth': 'intermediate',
            'distractor_quality': 'plausible'
        },
        'hard': {
            'vocabulary': 'technical',
            'concept_depth': 'deep',
            'distractor_quality': 'subtle'
        }
    }
    
    return apply_adjustments(base_question, adjustments[difficulty])
```

---

## 6. Overall Progress Calculation

```python
def calculate_overall_progress(mastery_map):
    """Calculate overall course progress percentage."""
    total_topics = sum(len(v) for v in mastery_map.values())
    
    if total_topics == 0:
        return 0
    
    # Weighted progress
    strong_weight = 1.0
    medium_weight = 0.5
    weak_weight = 0.25
    
    progress = (
        (len(mastery_map['strong']) * strong_weight +
         len(mastery_map['medium']) * medium_weight +
         len(mastery_map['weak']) * weak_weight) / total_topics
    ) * 100
    
    return progress
```

---

## Performance Considerations

1. **Caching**: Cache dependency graphs and topic orderings
2. **Incremental Updates**: Only recalculate affected weeks when plan updates
3. **Batch Processing**: Process multiple topics in parallel where possible
4. **Database Indexing**: Index topics by course, week, and mastery level

---

## Testing

```python
def test_plan_generation():
    syllabus = load_test_syllabus()
    plan = generate_study_plan(
        syllabus=syllabus,
        available_hours=8,
        target_grade='A',
        exam_date=datetime(2024, 12, 15)
    )
    
    assert len(plan.weeks) > 0
    assert all(week.topics for week in plan.weeks)
    assert sum(week.total_hours for week in plan.weeks) <= 8 * len(plan.weeks)
```

