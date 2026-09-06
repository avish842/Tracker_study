const Subject = require('../models/Subject');

const GATE_SUBJECTS = [
  { name: 'Engineering Mathematics', order: 1, topics: [
    'Linear Algebra', 'Calculus', 'Probability & Statistics', 'Differential Equations',
    'Graph Theory', 'Combinatorics', 'Numerical Methods'
  ]},
  { name: 'Discrete Mathematics', order: 2, topics: [
    'Set Theory', 'Relations & Functions', 'Propositional Logic', 'First Order Logic',
    'Group Theory', 'Lattices', 'Counting Principles'
  ]},
  { name: 'Digital Logic', order: 3, topics: [
    'Boolean Algebra', 'Logic Gates', 'Minimization', 'Combinational Circuits',
    'Sequential Circuits', 'Flip Flops', 'Number Systems'
  ]},
  { name: 'Computer Organization', order: 4, topics: [
    'Machine Instructions', 'Addressing Modes', 'CPU Design', 'ALU',
    'Memory Organization', 'Cache Memory', 'I/O Systems', 'Pipelining'
  ]},
  { name: 'Programming & Data Structures', order: 5, topics: [
    'Arrays', 'Linked Lists', 'Stacks & Queues', 'Trees', 'Graphs',
    'Hashing', 'Recursion', 'C Programming Basics'
  ]},
  { name: 'Algorithms', order: 6, topics: [
    'Searching', 'Sorting', 'Divide & Conquer', 'Greedy', 'Dynamic Programming',
    'Graph Algorithms', 'Complexity Analysis', 'NP-Completeness'
  ]},
  { name: 'Operating System', order: 7, topics: [
    'Process Management', 'Scheduling', 'Synchronization', 'Deadlock',
    'Memory Management', 'Virtual Memory', 'File Systems', 'I/O Management'
  ]},
  { name: 'DBMS', order: 8, topics: [
    'ER Model', 'Relational Model', 'SQL', 'Normalization', 'Transactions',
    'Concurrency Control', 'Recovery', 'Indexing & Hashing'
  ]},
  { name: 'Computer Networks', order: 9, topics: [
    'OSI Model', 'TCP/IP', 'Data Link Layer', 'Network Layer', 'Transport Layer',
    'Application Layer', 'Network Security', 'Routing Algorithms'
  ]},
  { name: 'Theory of Computation', order: 10, topics: [
    'Regular Languages', 'Context Free Languages', 'Pushdown Automata',
    'Turing Machines', 'Decidability', 'Complexity Classes', 'Pumping Lemma'
  ]},
  { name: 'Compiler Design', order: 11, topics: [
    'Lexical Analysis', 'Syntax Analysis', 'Parsing', 'Semantic Analysis',
    'Intermediate Code', 'Code Optimization', 'Code Generation', 'Symbol Table'
  ]},
];

const mongoose = require('mongoose');

exports.getSubjects = async (req, res) => {
  try {
    let subjects = await Subject.find({ userId: req.user.id }).sort('order');
    if (subjects.length === 0) {
      // Seed default subjects
      await Promise.all(
        GATE_SUBJECTS.map(s => {
          const subjectId = new mongoose.Types.ObjectId();
          return Subject.create({
            _id: subjectId,
            userId: req.user.id,
            name: s.name,
            order: s.order,
            topics: s.topics.map(t => ({ name: t, subjectId })),
          });
        })
      );
      subjects = await Subject.find({ userId: req.user.id }).sort('order');
    }
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createSubject = async (req, res) => {
  try {
    const subject = await Subject.create({ ...req.body, userId: req.user.id });
    res.status(201).json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateTopic = async (req, res) => {
  try {
    const { id } = req.params; // topicId
    const subject = await Subject.findOne({ userId: req.user.id, 'topics._id': id });
    if (!subject) return res.status(404).json({ error: 'Topic not found' });

    const topic = subject.topics.id(id);
    Object.assign(topic, req.body);

    if (req.body.completed && !topic.completedDate) {
      topic.completedDate = new Date();
      topic.revisionStage = 1;
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      topic.nextRevision = tomorrow;
    }

    await subject.save();
    res.json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteTopic = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await Subject.findOne({ userId: req.user.id, 'topics._id': id });
    if (!subject) return res.status(404).json({ error: 'Topic not found' });
    subject.topics.pull(id);
    await subject.save();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.addTopic = async (req, res) => {
  try {
    const { subjectId } = req.params;
    const subject = await Subject.findOne({ _id: subjectId, userId: req.user.id });
    if (!subject) return res.status(404).json({ error: 'Subject not found' });
    subject.topics.push({ ...req.body, subjectId });
    await subject.save();
    res.status(201).json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
