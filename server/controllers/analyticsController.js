const Subject = require('../models/Subject');
const StudySession = require('../models/StudySession');
const Revision = require('../models/Revision');
const PYQ = require('../models/PYQ');
const Mock = require('../models/Mock');
const Company = require('../models/Company');
const Settings = require('../models/Settings');

exports.getDashboard = async (req, res) => {
  try {
    const [subjects, sessions, revisions, pyqs, mocks, companies, settingsList] = await Promise.all([
      Subject.find({ userId: req.user.id }),
      StudySession.find({ userId: req.user.id }),
      Revision.find({ userId: req.user.id }),
      PYQ.find({ userId: req.user.id }),
      Mock.find({ userId: req.user.id }),
      Company.find({ userId: req.user.id }),
      Settings.find({ userId: req.user.id }),
    ]);

    let settings = settingsList[0];
    if (!settings) settings = await Settings.create({ userId: req.user.id });

    // Syllabus progress
    let totalTopics = 0, completedTopics = 0;
    for (const subj of subjects) {
      totalTopics += subj.topics.length;
      completedTopics += subj.topics.filter(t => t.completed).length;
    }
    const syllabusProgress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    // Due revisions
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let revisionDue = 0;
    for (const subj of subjects) {
      for (const topic of subj.topics) {
        if (topic.completed && topic.nextRevision) {
          const nr = new Date(topic.nextRevision);
          nr.setHours(0, 0, 0, 0);
          if (nr <= today) revisionDue++;
        }
      }
    }

    // PYQ stats
    const pyqSolved = pyqs.reduce((s, p) => s + p.attempted, 0);
    const pyqCorrect = pyqs.reduce((s, p) => s + p.correct, 0);
    const pyqAccuracy = pyqSolved > 0 ? Math.round((pyqCorrect / pyqSolved) * 100) : 0;

    // Mock stats
    const mockCount = mocks.length;
    const avgScore = mockCount > 0 ? Math.round(mocks.reduce((s, m) => s + m.score, 0) / mockCount) : 0;

    // Study hours (total)
    const totalMinutes = sessions.reduce((s, sess) => s + sess.duration, 0);
    const totalHours = Math.round((totalMinutes / 60) * 10) / 10;

    // Revision progress (% of completed topics that have been revised at least once)
    const completedWithRevision = subjects.flatMap(s => s.topics).filter(t => t.completed && t.revisionStage > 1).length;
    const revisionProgress = completedTopics > 0 ? Math.round((completedWithRevision / completedTopics) * 100) : 0;

    // PYQ progress
    const pyqProgress = pyqSolved > 0 ? Math.min(100, Math.round((pyqSolved / 500) * 100)) : 0;

    // Mock progress
    const mockProgress = mockCount > 0 ? Math.min(100, Math.round((mockCount / 20) * 100)) : 0;

    // Overall
    const overallProgress = Math.round(
      syllabusProgress * 0.5 +
      revisionProgress * 0.2 +
      pyqProgress * 0.2 +
      mockProgress * 0.1
    );

    // Heatmap (last 84 days)
    const heatmapData = [];
    for (let i = 83; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      const daySessions = sessions.filter(s => {
        const sd = new Date(s.date);
        return sd >= d && sd < next;
      });
      const mins = daySessions.reduce((s, sess) => s + sess.duration, 0);
      heatmapData.push({ date: d.toISOString().split('T')[0], minutes: mins, count: daySessions.length });
    }

    // Study streak
    let streak = 0;
    const checkDate = new Date();
    checkDate.setHours(0, 0, 0, 0);
    for (let i = 0; i < 365; i++) {
      const d = new Date(checkDate);
      d.setDate(d.getDate() - i);
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      const hasSessions = sessions.some(s => {
        const sd = new Date(s.date);
        return sd >= d && sd < next;
      });
      if (hasSessions) streak++;
      else break;
    }

    // Study hours last 30 days
    const studyLast30 = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      const daySessions = sessions.filter(s => {
        const sd = new Date(s.date);
        return sd >= d && sd < next;
      });
      const mins = daySessions.reduce((s, sess) => s + sess.duration, 0);
      studyLast30.push({ date: d.toISOString().split('T')[0], hours: Math.round((mins / 60) * 10) / 10 });
    }

    // Days to GATE
    const gateDate = new Date(settings.gateDate);
    const daysToGate = Math.max(0, Math.ceil((gateDate - new Date()) / (1000 * 60 * 60 * 24)));

    // Upcoming events (next 30 days)
    const upcoming = [];
    const thirtyDays = new Date();
    thirtyDays.setDate(thirtyDays.getDate() + 30);

    // Revision events
    for (const subj of subjects) {
      for (const topic of subj.topics) {
        if (topic.completed && topic.nextRevision) {
          const nr = new Date(topic.nextRevision);
          if (nr >= new Date() && nr <= thirtyDays) {
            upcoming.push({ type: 'Revision', title: topic.name, subject: subj.name, date: nr });
          }
        }
      }
    }

    // Mock events
    for (const mock of mocks) {
      const md = new Date(mock.date);
      if (md >= new Date() && md <= thirtyDays) {
        upcoming.push({ type: 'Mock', title: mock.name, date: md });
      }
    }

    // Company OA/Interview events
    for (const co of companies) {
      if (co.oaDate) {
        const oad = new Date(co.oaDate);
        if (oad >= new Date() && oad <= thirtyDays) {
          upcoming.push({ type: 'OA', title: co.company, role: co.role, date: oad });
        }
      }
      if (co.interviewDate) {
        const id = new Date(co.interviewDate);
        if (id >= new Date() && id <= thirtyDays) {
          upcoming.push({ type: 'Interview', title: co.company, role: co.role, date: id });
        }
      }
    }

    upcoming.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Subject completion for chart
    const subjectCompletion = subjects.map(s => ({
      name: s.name.split(' ').slice(0, 2).join(' '),
      progress: s.topics.length > 0 ? Math.round((s.topics.filter(t => t.completed).length / s.topics.length) * 100) : 0,
    }));

    res.json({
      daysToGate,
      targetScore: settings.targetScore,
      targetAIR: settings.targetAIR,
      overallProgress,
      syllabusProgress,
      revisionProgress,
      pyqProgress,
      mockProgress,
      totalHours,
      pyqSolved,
      mockCount,
      avgScore,
      revisionDue,
      streak,
      heatmapData,
      studyLast30,
      upcoming: upcoming.slice(0, 10),
      subjectCompletion,
      placements: {
        total: companies.length,
        applied: companies.filter(c => ['Applied', 'OA', 'Interview', 'HR', 'Selected'].includes(c.status)).length,
        oa: companies.filter(c => ['OA', 'Interview', 'HR', 'Selected'].includes(c.status)).length,
        interview: companies.filter(c => ['Interview', 'HR', 'Selected'].includes(c.status)).length,
        offers: companies.filter(c => c.status === 'Selected').length,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne({ userId: req.user.id });
    if (!settings) settings = await Settings.create({ userId: req.user.id });
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne({ userId: req.user.id });
    if (!settings) {
      settings = await Settings.create({ ...req.body, userId: req.user.id });
    } else {
      Object.assign(settings, req.body);
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

