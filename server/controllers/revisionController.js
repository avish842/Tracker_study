const Revision = require('../models/Revision');
const Subject = require('../models/Subject');

const INTERVALS = [1, 3, 7, 15, 30, 60];

exports.getTodayRevisions = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const subjects = await Subject.find({ userId: req.user.id });
    const dueTopics = [];

    for (const subj of subjects) {
      for (const topic of subj.topics) {
        if (topic.completed && topic.nextRevision) {
          const nr = new Date(topic.nextRevision);
          nr.setHours(0, 0, 0, 0);
          if (nr <= today) {
            dueTopics.push({
              topicId: topic._id,
              topicName: topic.name,
              subjectName: subj.name,
              difficulty: topic.difficulty,
              confidence: topic.confidence,
              revisionStage: topic.revisionStage,
              nextRevision: topic.nextRevision,
              lastRevised: topic.lastRevised,
            });
          }
        }
      }
    }

    res.json(dueTopics);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUpcomingRevisions = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const inSevenDays = new Date(today);
    inSevenDays.setDate(inSevenDays.getDate() + 7);

    const subjects = await Subject.find({ userId: req.user.id });
    const upcoming = [];

    for (const subj of subjects) {
      for (const topic of subj.topics) {
        if (topic.completed && topic.nextRevision) {
          const nr = new Date(topic.nextRevision);
          nr.setHours(0, 0, 0, 0);
          if (nr > today && nr <= inSevenDays) {
            upcoming.push({
              topicId: topic._id,
              topicName: topic.name,
              subjectName: subj.name,
              difficulty: topic.difficulty,
              confidence: topic.confidence,
              revisionStage: topic.revisionStage,
              nextRevision: topic.nextRevision,
            });
          }
        }
      }
    }

    upcoming.sort((a, b) => new Date(a.nextRevision) - new Date(b.nextRevision));
    res.json(upcoming);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllRevisions = async (req, res) => {
  try {
    const revisions = await Revision.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(revisions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.markRevised = async (req, res) => {
  try {
    const { topicId } = req.params;
    const { minutes, confidence } = req.body;

    const subject = await Subject.findOne({ userId: req.user.id, 'topics._id': topicId });
    if (!subject) return res.status(404).json({ error: 'Topic not found' });

    const topic = subject.topics.id(topicId);
    const currentStage = topic.revisionStage || 1;
    const nextStage = Math.min(currentStage + 1, INTERVALS.length);
    const intervalDays = INTERVALS[nextStage - 1] || 60;

    const now = new Date();
    const nextRevisionDate = new Date(now);
    nextRevisionDate.setDate(nextRevisionDate.getDate() + intervalDays);

    topic.revisionStage = nextStage;
    topic.lastRevised = now;
    topic.nextRevision = nextRevisionDate;
    if (confidence) topic.confidence = confidence;
    await subject.save();

    // Log the revision
    const revisionLog = await Revision.create({
      userId: req.user.id,
      topicId,
      topicName: topic.name,
      subjectName: subject.name,
      revisionNo: currentStage,
      date: now,
      minutes: minutes || 30,
      confidence: confidence || topic.confidence,
    });

    res.json({ topic, revisionLog, nextRevision: nextRevisionDate });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getWeakTopics = async (req, res) => {
  try {
    const subjects = await Subject.find({ userId: req.user.id });
    const weak = [];
    for (const subj of subjects) {
      for (const topic of subj.topics) {
        if (topic.completed && topic.confidence <= 2) {
          weak.push({
            topicId: topic._id,
            topicName: topic.name,
            subjectName: subj.name,
            confidence: topic.confidence,
            difficulty: topic.difficulty,
            nextRevision: topic.nextRevision,
          });
        }
      }
    }
    res.json(weak);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
