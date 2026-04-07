import { AreaChart as RechartsAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { caloriesTrendData } from '../data/fitnessData';

export default function LineChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsAreaChart data={caloriesTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ec4899" stopOpacity={0.6}/>
            <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="day" stroke="#94a3b8" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
        <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
        <Tooltip 
          contentStyle={{ backgroundColor: 'rgba(15, 15, 20, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)', padding: '12px' }}
          itemStyle={{ color: '#fff', fontWeight: 600 }}
          labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
        />
        <Area 
          type="monotone" 
          dataKey="calories" 
          stroke="#ec4899" 
          strokeWidth={4}
          fillOpacity={1} 
          fill="url(#colorCalories)"
          activeDot={{ r: 6, strokeWidth: 0, fill: '#fff', filter: 'drop-shadow(0px 0px 8px rgba(236, 72, 153, 0.8))' }}
        />
      </RechartsAreaChart>
    </ResponsiveContainer>
  );
}
