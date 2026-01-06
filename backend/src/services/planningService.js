const { v4: uuidv4 } = require('uuid');

class PlanningService {
  generatePlan(syllabus, availableHours, targetGrade, examDate, startDate) {
    // Parse syllabus topics
    const topics = this.parseSyllabus(syllabus);
    
    // Build dependency graph
    const graph = this.buildDependencyGraph(topics);
    
    // Topological sort
    const orderedTopics = this.topologicalSort(graph);
    
    // Estimate hours per topic
    orderedTopics.forEach(topic => {
      const complexity = this.estimateComplexity(topic);
      topic.hours = complexity * 2;
    });
    
    // Calculate weeks available
    const examDateObj = new Date(examDate);
    const startDateObj = new Date(startDate);
    const daysUntilExam = Math.ceil((examDateObj - startDateObj) / (1000 * 60 * 60 * 24));
    const weeksAvailable = Math.ceil(daysUntilExam / 7);
    
    // Allocate topics to weeks
    const weeklyPlan = this.allocateToWeeks(orderedTopics, availableHours, weeksAvailable);
    
    // Generate daily tasks
    weeklyPlan.forEach(week => {
      week.dailyTasks = this.breakIntoDaily(week.topics, availableHours);
    });
    
    // Add review cycles (spaced repetition)
    this.addReviewCycles(weeklyPlan, weeksAvailable);
    
    return {
      planId: uuidv4(),
      weeks: weeklyPlan,
      currentWeek: 1
    };
  }

  parseSyllabus(syllabus) {
    // Simple parsing - in production, use NLP/LLM to extract topics
    const topics = [];
    const lines = syllabus.split('\n');
    
    lines.forEach((line, index) => {
      if (line.match(/^\d+\.|^Chapter|^Unit/i)) {
        topics.push({
          name: line.trim(),
          prerequisites: [],
          complexity: 3 // Default
        });
      }
    });
    
    return topics.length > 0 ? topics : [
      { name: 'Introduction', prerequisites: [], complexity: 2 },
      { name: 'Fundamentals', prerequisites: [], complexity: 3 },
      { name: 'Advanced Topics', prerequisites: ['Fundamentals'], complexity: 4 }
    ];
  }

  buildDependencyGraph(topics) {
    const graph = {};
    topics.forEach(topic => {
      graph[topic.name] = topic.prerequisites || [];
    });
    return graph;
  }

  topologicalSort(graph) {
    const inDegree = {};
    Object.keys(graph).forEach(node => {
      inDegree[node] = 0;
    });
    
    Object.values(graph).forEach(deps => {
      deps.forEach(dep => {
        if (inDegree[dep] !== undefined) {
          inDegree[dep]++;
        }
      });
    });
    
    const queue = Object.keys(inDegree).filter(node => inDegree[node] === 0);
    const result = [];
    
    while (queue.length > 0) {
      const node = queue.shift();
      result.push({ name: node, hours: 0, priority: 'medium' });
      
      Object.keys(graph).forEach(neighbor => {
        if (graph[neighbor].includes(node)) {
          inDegree[neighbor]--;
          if (inDegree[neighbor] === 0) {
            queue.push(neighbor);
          }
        }
      });
    }
    
    return result;
  }

  estimateComplexity(topic) {
    // Simple heuristic
    return topic.complexity || 3;
  }

  allocateToWeeks(topics, availableHours, weeksAvailable) {
    const weeklyPlan = [];
    let currentWeek = 1;
    let hoursUsedThisWeek = 0;
    
    topics.forEach(topic => {
      if (hoursUsedThisWeek + topic.hours > availableHours) {
        currentWeek++;
        hoursUsedThisWeek = 0;
      }
      
      if (!weeklyPlan[currentWeek - 1]) {
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() + (currentWeek - 1) * 7);
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        
        weeklyPlan[currentWeek - 1] = {
          weekNum: currentWeek,
          startDate: weekStart,
          endDate: weekEnd,
          topics: [],
          dailyTasks: []
        };
      }
      
      weeklyPlan[currentWeek - 1].topics.push(topic);
      hoursUsedThisWeek += topic.hours;
    });
    
    return weeklyPlan;
  }

  breakIntoDaily(topics, availableHours) {
    const tasks = [];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    topics.forEach((topic, index) => {
      const dayIndex = index % 7;
      const taskTypes = ['reading', 'practice', 'quiz'];
      const type = taskTypes[index % taskTypes.length];
      
      tasks.push({
        taskId: uuidv4(),
        date: new Date(),
        description: `${type === 'reading' ? 'Read' : type === 'practice' ? 'Practice' : 'Quiz'}: ${topic.name}`,
        duration: Math.ceil(topic.hours * 60 / 3), // Distribute hours
        type,
        completed: false
      });
    });
    
    return tasks;
  }

  addReviewCycles(weeklyPlan, weeksAvailable) {
    weeklyPlan.forEach((week, weekIndex) => {
      week.topics.forEach(topic => {
        const reviewWeeks = [weekIndex + 3, weekIndex + 5, weekIndex + 9];
        reviewWeeks.forEach(reviewWeek => {
          if (reviewWeek < weeksAvailable && weeklyPlan[reviewWeek]) {
            weeklyPlan[reviewWeek].dailyTasks.push({
              taskId: uuidv4(),
              date: new Date(),
              description: `Review: ${topic.name}`,
              duration: 30,
              type: 'review',
              completed: false
            });
          }
        });
      });
    });
  }

  updatePlanOnMissedDays(plan, missedDays, currentWeek) {
    // Compress remaining weeks if needed
    const remainingWeeks = plan.weeks.length - currentWeek;
    const remainingHours = plan.weeks.slice(currentWeek).reduce((sum, week) => {
      return sum + week.topics.reduce((s, t) => s + t.hours, 0);
    }, 0);
    
    const availableHours = remainingWeeks * plan.weeklyHours;
    
    if (remainingHours > availableHours) {
      plan.weeks.slice(currentWeek).forEach(week => {
        week.topics.forEach(topic => {
          if (topic.priority === 'low') {
            topic.hours = Math.max(topic.hours * 0.7, 1);
          }
        });
      });
    }
    
    // Reschedule missed tasks
    const currentWeekPlan = plan.weeks[currentWeek - 1];
    if (currentWeekPlan) {
      const missedTasks = currentWeekPlan.dailyTasks.slice(0, missedDays);
      currentWeekPlan.dailyTasks = currentWeekPlan.dailyTasks.slice(missedDays);
      
      // Insert into next available slots
      missedTasks.forEach(task => {
        this.insertIntoNextSlot(task, plan, currentWeek);
      });
    }
    
    return plan;
  }

  insertIntoNextSlot(task, plan, startWeek) {
    for (let weekIndex = startWeek; weekIndex < plan.weeks.length; weekIndex++) {
      const week = plan.weeks[weekIndex];
      if (week.dailyTasks.length < 7) {
        week.dailyTasks.push(task);
        return;
      }
    }
  }
}

module.exports = new PlanningService();

