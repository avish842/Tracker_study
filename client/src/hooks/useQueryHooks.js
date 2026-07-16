import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as categoriesApi from '../api/categoriesApi';
import * as subjectsApi from '../api/subjectsApi';
import * as skillsApi from '../api/skillsApi';
import * as topicsApi from '../api/topicsApi';
import * as subtopicsApi from '../api/subtopicsApi';
import * as studySessionsApi from '../api/studySessionsApi';
import * as notesApi from '../api/notesApi';
import * as goalsApi from '../api/goalsApi';
import * as revisionsApi from '../api/revisionsApi';
import * as achievementsApi from '../api/achievementsApi';
import * as dailyActivityApi from '../api/dailyActivityApi';
import * as notificationsApi from '../api/notificationsApi';
import * as resourcesApi from '../api/resourcesApi';
import * as analyticsApi from '../api/analyticsApi';
import * as dashboardApi from '../api/dashboardApi';
import toast from 'react-hot-toast';

// ── Generic CRUD hook factory ──
function useCrudHooks(key, api) {
  const useList = (params) =>
    useQuery({
      queryKey: [key, params],
      queryFn: () => api.getAll(params),
      staleTime: 60000,
    });

  const useOne = (id) =>
    useQuery({
      queryKey: [key, id],
      queryFn: () => api.getOne(id),
      enabled: !!id,
    });

  const useCreate = () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: api.create,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [key] });
        toast.success('Created successfully');
      },
      onError: (err) => toast.error(err?.response?.data?.message || 'Create failed'),
    });
  };

  const useUpdate = () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: ({ id, ...body }) => api.update(id, body),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [key] });
        toast.success('Updated successfully');
      },
      onError: (err) => toast.error(err?.response?.data?.message || 'Update failed'),
    });
  };

  const useDelete = () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: api.remove,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [key] });
        toast.success('Deleted successfully');
      },
      onError: (err) => toast.error(err?.response?.data?.message || 'Delete failed'),
    });
  };

  return { useList, useOne, useCreate, useUpdate, useDelete };
}

// ── Categories ──
const categoriesAdapter = {
  getAll: categoriesApi.getCategories,
  getOne: categoriesApi.getCategory,
  create: categoriesApi.createCategory,
  update: (id, body) => categoriesApi.updateCategory(id, body),
  remove: categoriesApi.deleteCategory,
};
export const {
  useList: useCategories,
  useOne: useCategory,
  useCreate: useCreateCategory,
  useUpdate: useUpdateCategory,
  useDelete: useDeleteCategory,
} = useCrudHooks('categories', categoriesAdapter);

// ── Subjects ──
const subjectsAdapter = {
  getAll: subjectsApi.getSubjects,
  getOne: subjectsApi.getSubject,
  create: subjectsApi.createSubject,
  update: (id, body) => subjectsApi.updateSubject(id, body),
  remove: subjectsApi.deleteSubject,
};
export const {
  useList: useSubjects,
  useOne: useSubject,
  useCreate: useCreateSubject,
  useUpdate: useUpdateSubject,
  useDelete: useDeleteSubject,
} = useCrudHooks('subjects', subjectsAdapter);

// ── Skills ──
const skillsAdapter = {
  getAll: skillsApi.getSkills,
  getOne: skillsApi.getSkill,
  create: skillsApi.createSkill,
  update: (id, body) => skillsApi.updateSkill(id, body),
  remove: skillsApi.deleteSkill,
};
export const {
  useList: useSkills,
  useOne: useSkill,
  useCreate: useCreateSkill,
  useUpdate: useUpdateSkill,
  useDelete: useDeleteSkill,
} = useCrudHooks('skills', skillsAdapter);

// ── Topics ──
const topicsAdapter = {
  getAll: topicsApi.getTopics,
  getOne: topicsApi.getTopic,
  create: topicsApi.createTopic,
  update: (id, body) => topicsApi.updateTopic(id, body),
  remove: topicsApi.deleteTopic,
};
export const {
  useList: useTopics,
  useOne: useTopic,
  useCreate: useCreateTopic,
  useUpdate: useUpdateTopic,
  useDelete: useDeleteTopic,
} = useCrudHooks('topics', topicsAdapter);

// ── Subtopics ──
const subtopicsAdapter = {
  getAll: subtopicsApi.getSubtopics,
  getOne: subtopicsApi.getSubtopic,
  create: subtopicsApi.createSubtopic,
  update: (id, body) => subtopicsApi.updateSubtopic(id, body),
  remove: subtopicsApi.deleteSubtopic,
};
export const {
  useList: useSubtopics,
  useOne: useSubtopic,
  useCreate: useCreateSubtopic,
  useUpdate: useUpdateSubtopic,
  useDelete: useDeleteSubtopic,
} = useCrudHooks('subtopics', subtopicsAdapter);

// ── Study Sessions ──
const studySessionsAdapter = {
  getAll: studySessionsApi.getStudySessions,
  getOne: studySessionsApi.getStudySession,
  create: studySessionsApi.createStudySession,
  update: (id, body) => studySessionsApi.updateStudySession(id, body),
  remove: studySessionsApi.deleteStudySession,
};
export const {
  useList: useStudySessions,
  useOne: useStudySession,
  useCreate: useCreateStudySession,
  useUpdate: useUpdateStudySession,
  useDelete: useDeleteStudySession,
} = useCrudHooks('studySessions', studySessionsAdapter);

export function useEndStudySession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }) => studySessionsApi.endStudySession(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studySessions'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      toast.success('Session completed!');
    },
  });
}

// ── Notes ──
const notesAdapter = {
  getAll: notesApi.getNotes,
  getOne: notesApi.getNote,
  create: notesApi.createNote,
  update: (id, body) => notesApi.updateNote(id, body),
  remove: notesApi.deleteNote,
};
export const {
  useList: useNotes,
  useOne: useNote,
  useCreate: useCreateNote,
  useUpdate: useUpdateNote,
  useDelete: useDeleteNote,
} = useCrudHooks('notes', notesAdapter);

// ── Goals ──
const goalsAdapter = {
  getAll: goalsApi.getGoals,
  getOne: goalsApi.getGoal,
  create: goalsApi.createGoal,
  update: (id, body) => goalsApi.updateGoal(id, body),
  remove: goalsApi.deleteGoal,
};
export const {
  useList: useGoals,
  useOne: useGoal,
  useCreate: useCreateGoal,
  useUpdate: useUpdateGoal,
  useDelete: useDeleteGoal,
} = useCrudHooks('goals', goalsAdapter);

// ── Revisions ──
export function useRevisions(params) {
  return useQuery({
    queryKey: ['revisions', params],
    queryFn: () => revisionsApi.getRevisions(params),
    staleTime: 60000,
  });
}

export function useDueRevisions() {
  return useQuery({
    queryKey: ['revisions', 'due'],
    queryFn: revisionsApi.getDueRevisions,
    staleTime: 30000,
  });
}

export function useCreateRevision() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: revisionsApi.createRevision,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['revisions'] });
      toast.success('Revision scheduled');
    },
  });
}

export function useReviewRevision() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }) => revisionsApi.reviewRevision(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['revisions'] });
      toast.success('Review recorded');
    },
  });
}

// ── Resources ──
const resourcesAdapter = {
  getAll: resourcesApi.getResources,
  getOne: resourcesApi.getResource,
  create: resourcesApi.createResource,
  update: (id, body) => resourcesApi.updateResource(id, body),
  remove: resourcesApi.deleteResource,
};
export const {
  useList: useResources,
  useOne: useResource,
  useCreate: useCreateResource,
  useUpdate: useUpdateResource,
  useDelete: useDeleteResource,
} = useCrudHooks('resources', resourcesAdapter);

// ── Achievements ──
export function useAchievements(params) {
  return useQuery({
    queryKey: ['achievements', params],
    queryFn: () => achievementsApi.getAchievements(params),
    staleTime: 120000,
  });
}

export function useUserAchievements() {
  return useQuery({
    queryKey: ['achievements', 'me'],
    queryFn: achievementsApi.getUserAchievements,
    staleTime: 120000,
  });
}

// ── Daily Activity ──
export function useDailyActivity(params) {
  return useQuery({
    queryKey: ['dailyActivity', params],
    queryFn: () => dailyActivityApi.getDailyActivity(params),
    staleTime: 60000,
  });
}

export function useTodayActivity() {
  return useQuery({
    queryKey: ['dailyActivity', 'today'],
    queryFn: dailyActivityApi.getTodayActivity,
    staleTime: 30000,
  });
}

// ── Notifications ──
export function useNotifications(params) {
  return useQuery({
    queryKey: ['notifications', params],
    queryFn: () => notificationsApi.getNotifications(params),
    staleTime: 30000,
  });
}

export function useMarkAsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: notificationsApi.markAsRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });
}

export function useMarkAllAsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: notificationsApi.markAllAsRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });
}

// ── Analytics ──
export function useAnalytics(params) {
  return useQuery({
    queryKey: ['analytics', params],
    queryFn: () => analyticsApi.getAnalytics(params),
    staleTime: 120000,
  });
}

export function useStudyAnalytics(params) {
  return useQuery({
    queryKey: ['analytics', 'study', params],
    queryFn: () => analyticsApi.getStudyAnalytics(params),
    staleTime: 120000,
  });
}

export function useProductivityScore() {
  return useQuery({
    queryKey: ['analytics', 'productivity'],
    queryFn: analyticsApi.getProductivityScore,
    staleTime: 120000,
  });
}

export function useHeatmapData(params) {
  return useQuery({
    queryKey: ['analytics', 'heatmap', params],
    queryFn: () => analyticsApi.getHeatmapData(params),
    staleTime: 120000,
  });
}

export function useCategoryDistribution() {
  return useQuery({
    queryKey: ['analytics', 'categories'],
    queryFn: analyticsApi.getCategoryDistribution,
    staleTime: 120000,
  });
}

export function useStreakData() {
  return useQuery({
    queryKey: ['analytics', 'streak'],
    queryFn: analyticsApi.getStreakData,
    staleTime: 60000,
  });
}

// ── Dashboard ──
export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: dashboardApi.getDashboardStats,
    staleTime: 60000,
  });
}

export function useRecentActivity() {
  return useQuery({
    queryKey: ['dashboard', 'recentActivity'],
    queryFn: dashboardApi.getRecentActivity,
    staleTime: 30000,
  });
}

export function useUpcomingDeadlines() {
  return useQuery({
    queryKey: ['dashboard', 'deadlines'],
    queryFn: dashboardApi.getUpcomingDeadlines,
    staleTime: 60000,
  });
}

export function useStudyHoursChart(params) {
  return useQuery({
    queryKey: ['dashboard', 'studyHours', params],
    queryFn: () => dashboardApi.getStudyHoursChart(params),
    staleTime: 120000,
  });
}
