import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Clock, CheckCircle, FileText, Link2, Edit3, Trash2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import ProgressBar from '../components/ui/ProgressBar';
import Skeleton from '../components/ui/Skeleton';
import TreeView from '../components/TreeView';
import { useSubject, useTopics, useCreateTopic, useDeleteTopic } from '../hooks/useQueryHooks';
import { formatDuration } from '../lib/utils';
import { ANIMATION } from '../lib/constants';

export default function SubjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [topicForm, setTopicForm] = useState({ name: '', description: '' });

  const { data: subjectData, isLoading: subLoading } = useSubject(id);
  const { data: topicsData, isLoading: topLoading } = useTopics({ subject: id });
  const createTopic = useCreateTopic();
  const deleteTopic = useDeleteTopic();

  const subject = subjectData?.data?.data || subjectData?.data || null;
  const topics = topicsData?.data?.data || topicsData?.data || [];

  const treeData = useMemo(() => {
    return topics.map((t) => ({
      id: t._id,
      name: t.name,
      progress: t.completionPercentage || 0,
      badge: t.subtopicCount ? `${t.subtopicCount}` : undefined,
      badgeColor: 'bg-indigo-500/20 text-indigo-400',
      children: (t.subtopics || []).map((st) => ({
        id: st._id,
        name: st.name,
        progress: st.isCompleted ? 100 : 0,
      })),
    }));
  }, [topics]);

  const handleCreateTopic = (e) => {
    e.preventDefault();
    createTopic.mutate({ ...topicForm, subject: id }, { onSuccess: () => { setShowModal(false); setTopicForm({ name: '', description: '' }); } });
  };

  if (subLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48 rounded-lg" />
        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  return (
    <motion.div {...ANIMATION.pageTransition} className="space-y-6">
      {/* Back + Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/subjects')} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-100">{subject?.name || 'Subject'}</h1>
          <p className="text-sm text-slate-400 mt-0.5">{subject?.category?.name || 'Uncategorized'}</p>
        </div>
        <Button icon={Plus} onClick={() => setShowModal(true)}>Add Topic</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Progress', value: `${Math.round(subject?.completionPercentage || 0)}%`, icon: CheckCircle, color: 'text-emerald-400' },
          { label: 'Time Spent', value: formatDuration(subject?.totalTimeSpent || 0), icon: Clock, color: 'text-indigo-400' },
          { label: 'Topics', value: topics.length, icon: FileText, color: 'text-cyan-400' },
          { label: 'Resources', value: subject?.resourceCount || 0, icon: Link2, color: 'text-amber-400' },
        ].map((stat, i) => (
          <Card key={i} padding={false} hover={false} className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/5">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs text-slate-500">{stat.label}</p>
                <p className="text-lg font-bold text-slate-100">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Overall Progress */}
      <Card hover={false}>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-slate-100">Overall Progress</h3>
          <span className="text-sm font-medium text-indigo-400">{Math.round(subject?.completionPercentage || 0)}%</span>
        </div>
        <ProgressBar value={subject?.completionPercentage || 0} size="lg" />
        {subject?.description && (
          <p className="text-sm text-slate-400 mt-4">{subject.description}</p>
        )}
      </Card>

      {/* Topics Tree */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-100">Topics</h3>
          <span className="text-xs text-slate-500">{topics.length} topics</span>
        </div>
        {topLoading ? (
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10 rounded-lg" />)}
          </div>
        ) : treeData.length === 0 ? (
          <div className="py-8 text-center">
            <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-sm text-slate-500">No topics yet. Add your first topic!</p>
          </div>
        ) : (
          <TreeView data={treeData} onSelect={(node) => navigate(`/topics/${node.id}`)} />
        )}
      </Card>

      {/* Add Topic Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Topic">
        <form onSubmit={handleCreateTopic} className="space-y-4">
          <Input label="Topic Name" value={topicForm.name} onChange={(e) => setTopicForm({ ...topicForm, name: e.target.value })} placeholder="e.g. Binary Trees" required />
          <Input label="Description" value={topicForm.description} onChange={(e) => setTopicForm({ ...topicForm, description: e.target.value })} placeholder="Brief description..." />
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setShowModal(false)} className="flex-1">Cancel</Button>
            <Button type="submit" isLoading={createTopic.isPending} className="flex-1">Create Topic</Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
}
