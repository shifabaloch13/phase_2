'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, AlertTriangle, Calendar, Flag, TrendingUp, PieChart, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

interface TaskStatsProps {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  highPriorityTasks: number;
  mediumPriorityTasks: number;
  lowPriorityTasks: number;
}

const TaskStats = ({
  totalTasks,
  completedTasks,
  pendingTasks,
  overdueTasks,
  highPriorityTasks,
  mediumPriorityTasks,
  lowPriorityTasks
}: TaskStatsProps) => {
  const completionPercentage = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  const stats = [
    {
      title: "Completed",
      value: completedTasks,
      icon: <CheckCircle className="h-6 w-6 text-green-500" />,
      color: "from-green-500 to-emerald-500",
      bg: "bg-green-500/10"
    },
    {
      title: "Pending",
      value: pendingTasks,
      icon: <Circle className="h-6 w-6 text-blue-500" />,
      color: "from-blue to-cyan-500",
      bg: "bg-blue-500/10"
    },
    {
      title: "Overdue",
      value: overdueTasks,
      icon: <AlertTriangle className="h-6 w-6 text-red-500" />,
      color: "from-red-500 to-orange-500",
      bg: "bg-red"
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: <TrendingUp className="h-6 w-6 text-purple-500" />,
      color: "from-purple-500 to-violet-500",
      bg: "bg-purple-500/10"
    }
  ];

  const priorityStats = [
    {
      title: "High Priority",
      value: highPriorityTasks,
      icon: <Flag className="h-5 w-5 text-red-500" />,
      color: "text-red-500",
      bg: "bg-red-500/10"
    },
    {
      title: "Medium Priority",
      value: mediumPriorityTasks,
      icon: <Flag className="h-5 w-5 text-yellow-500" />,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10"
    },
    {
      title: "Low Priority",
      value: lowPriorityTasks,
      icon: <Flag className="h-5 w-5 text-blue-500" />,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    }
  ];

  return (
    <div className="mb-8">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="shadow-lg rounded-2xl border-0 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-5 flex items-center">
                <div className={`${stat.bg} p-3 rounded-xl mr-4`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground/80">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Progress and Priority Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <Card className="shadow-lg rounded-2xl border-0 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <div className="bg-indigo-500/10 p-2 rounded-lg">
                  <BarChart3 className="h-5 w-5 text-indigo-500" />
                </div>
                <span className="text-foreground">Completion Progress</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-foreground">Overall Progress</span>
                <span className="text-sm font-bold text-foreground">{completionPercentage}%</span>
              </div>
              <Progress value={completionPercentage} className="h-3 rounded-full overflow-hidden" />
              <div className="mt-3 text-xs text-muted-foreground dark:text-muted-foreground/80">
                {completedTasks} of {totalTasks} tasks completed
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Priority Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
          className="lg:col-span-2"
        >
          <Card className="shadow-lg rounded-2xl border-0 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <div className="bg-amber-500/10 p-2 rounded-lg">
                  <PieChart className="h-5 w-5 text-amber-500" />
                </div>
                <span className="text-foreground">Priority Distribution</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {priorityStats.map((priorityStat, index) => (
                  <div
                    key={priorityStat.title}
                    className={`p-4 rounded-xl ${priorityStat.bg} border border-border/20`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={priorityStat.bg}>
                        {priorityStat.icon}
                      </div>
                      <span className="text-sm font-medium text-foreground">{priorityStat.title}</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground">{priorityStat.value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export { TaskStats };