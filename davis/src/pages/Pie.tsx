import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { workoutTypeDistribution } from '../data/fitnessData';

const PIE_COLORS = ['#6366f1', '#ec4899', '#14b8a6', '#f59e0b'];

export default function PieChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsPieChart>
        <Pie
          data={workoutTypeDistribution}
          cx="50%"
          cy="45%"
          innerRadius={70}
          outerRadius={90}
          paddingAngle={8}
          dataKey="value"
          nameKey="type"
          stroke="none"
          cornerRadius={6}
        >
          {workoutTypeDistribution.map((_, index) => (
             <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.3))' }} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ backgroundColor: 'rgba(15, 15, 20, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
          itemStyle={{ color: '#fff', fontWeight: 600 }}
        />
        <Legend 
          verticalAlign="bottom" 
          height={36} 
          iconType="circle" 
          wrapperStyle={{ fontSize: '13px', paddingTop: '10px' }} 
        />
      </RechartsPieChart>
    </ResponsiveContainer>
  );
}
