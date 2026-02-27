import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { fetchStats } from '../api';



const StatCard = ({ title, value, icon: Icon, trend, colorClass }) => (
    <div className="glass-card stat-card">
        <div className={`stat-card-blur ${colorClass}-bg`}></div>
        <div className="stat-info">
            <p className="stat-title">{title}</p>
            <h3 className="stat-value">{value}</h3>
            <div className="stat-trend-wrap">
                <span className={`stat-trend ${colorClass}-bg ${colorClass}-text`}>
                    {trend}
                </span>
                <span className="stat-vs">vs last month</span>
            </div>
        </div>
        <div className={`stat-icon-wrap ${colorClass}-bg ${colorClass}-border ${colorClass}-shadow`}>
            <Icon size={24} className={`${colorClass}-text`} />
        </div>
    </div>
);

const DepartmentRow = ({ name, total, open, resolved, progress }) => (
    <div className="dept-row">
        <div className="flex-1">
            <h4 className="dept-name">{name}</h4>
            <div className="dept-stats">
                <span style={{ color: 'var(--gray-400)' }}>Total: {total}</span>
                <span style={{ color: 'var(--red-400)' }}>Open: {open}</span>
                <span style={{ color: 'var(--green-400)' }}>Resolved: {resolved}</span>
            </div>
        </div>
        <div className="dept-progress">
            <div className="dept-progress-info">
                <span style={{ color: 'var(--gray-400)' }}>SLA Compliance</span>
                <span style={{ color: 'var(--primary-400)', fontWeight: 'bold' }}>{progress}%</span>
            </div>
            <div className="progress-bar-bg">
                <div
                    className="progress-bar-fill"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
    </div>
);

export default function Dashboard() {
    const [stats, setStats] = useState({ total: 0, critical: 0, resolutionRate: 0, avgSLA: '...' });

    useEffect(() => {
        const load = async () => {
            const data = await fetchStats();
            if (data) setStats(data);
        };
        load();
    }, []);

    return (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="page-header">
                <div>
                    <h2 className="title gradient-text">Overview</h2>
                    <p className="subtitle">Real-time status of civic operations and grievances.</p>
                </div>
                <button className="btn-primary">
                    Generate Report
                </button>
            </div>

            <div className="grid grid-cols-4">
                <StatCard title="Total Complaints" value={stats.total} icon={TrendingUp} trend="+12%" colorClass="color-primary" />
                <StatCard title="Critical Incidents" value={stats.critical} icon={AlertCircle} trend="-5%" colorClass="color-red" />
                <StatCard title="Resolution Rate" value={`${stats.resolutionRate}%`} icon={CheckCircle2} trend="+2%" colorClass="color-green" />
                <StatCard title="Avg SLA Time" value={stats.avgSLA} icon={Clock} trend="-1 hr" colorClass="color-blue" />
            </div>

            <div className="grid grid-cols-3">


                <div className="glass-panel" style={{ gridColumn: 'span 3', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', marginBottom: '1.5rem' }}>Department Ranking</h3>
                    <div className="custom-scrollbar" style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {stats.deptStats?.map(dept => (
                            <DepartmentRow
                                key={dept.name}
                                name={dept.name}
                                total={dept.total}
                                open={dept.open}
                                resolved={dept.resolved}
                                progress={dept.progress}
                            />
                        ))}
                        {(!stats.deptStats || stats.deptStats.length === 0) && (
                            <p className="subtitle">No data available</p>
                        )}
                    </div>
                </div>
            </div>


        </div>
    );
}
