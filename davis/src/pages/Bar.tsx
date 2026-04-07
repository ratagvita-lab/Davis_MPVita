import { BarChart as RechartsBarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { workoutDurationData } from '../data/fitnessData';

export default function BarChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsBarChart data={workoutDurationData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity={0.6} />
          </linearGradient>
          <linearGradient id="barGradientActive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#0d9488" stopOpacity={0.6} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
        <XAxis dataKey="day" stroke="#94a3b8" axisLine={false} tickLine={false} fontSize={12} dy={10} />
        <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} fontSize={12} />
        <Tooltip 
          cursor={{fill: 'rgba(255,255,255,0.03)'}} 
          contentStyle={{ backgroundColor: 'rgba(15, 15, 20, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} 
          itemStyle={{ color: '#fff', fontWeight: 600 }}
          labelStyle={{ color: '#94a3b8' }}
        />
        <Bar dataKey="avgDuration" radius={[6, 6, 6, 6]} barSize={28}>
          {
            workoutDurationData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.day === 'Sat' ? 'url(#barGradientActive)' : 'url(#barGradient)'} />
            ))
          }
        </Bar>
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}
