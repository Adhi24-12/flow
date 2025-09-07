 const { useState, useEffect } = React;

        // Team data
        const teamMembersData = [
            { id: 1, name: 'ADITHYAN', role: 'Frontend Developer', tasksCompleted: 12, ongoingTasks: 3, color: '#3a7bd5' },
            { id: 2, name: 'VIJAY', role: 'Backend Developer', tasksCompleted: 18, ongoingTasks: 2, color: '#00d2ff' },
            { id: 3, name: 'AJITH', role: 'UI/UX Designer', tasksCompleted: 9, ongoingTasks: 4, color: '#ff9900' },
            { id: 4, name: 'RAJINI', role: 'Project Manager', tasksCompleted: 5, ongoingTasks: 5, color: '#6a11cb' },
            { id: 5, name: 'LOKESH', role: 'DevOps Engineer', tasksCompleted: 14, ongoingTasks: 2, color: '#ff5e62' },
            { id: 6, name: 'THRISHA', role: 'QA Engineer', tasksCompleted: 20, ongoingTasks: 1, color: '#ff4b2b' }
        ];

        // Initial tasks data
        const initialTasks = [
            { id: 1, title: 'Implement user authentication', assignee: 'ADITHYAN', dueDate: '2023-06-15', priority: 'high', completed: false },
            { id: 2, title: 'Design dashboard UI', assignee: 'AJITH', dueDate: '2023-06-10', priority: 'medium', completed: false },
            { id: 3, title: 'Set up database schema', assignee: 'VIJAY', dueDate: '2023-06-12', priority: 'high', completed: true },
            { id: 4, title: 'Write unit tests', assignee: 'THRISHA', dueDate: '2023-06-20', priority: 'medium', completed: false },
            { id: 5, title: 'Deploy to production', assignee: 'LOKESH', dueDate: '2023-06-25', priority: 'low', completed: false },
            { id: 6, title: 'Create project documentation', assignee: 'RAJINI', dueDate: '2023-06-18', priority: 'medium', completed: false }
        ];

        // Dashboard statistics
        const stats = [
            { title: 'Total Tasks', value: '24', icon: 'fas fa-tasks', color: '#3a7bd5' },
            { title: 'Completed', value: '8', icon: 'fas fa-check-circle', color: '#00d2ff' },
            { title: 'In Progress', value: '12', icon: 'fas fa-spinner', color: '#ff9900' },
            { title: 'Pending', value: '4', icon: 'fas fa-clock', color: '#ff5e62' }
        ];

        // Sidebar component
        function Sidebar({ activeTab, setActiveTab }) {
            const navItems = [
                { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
                { id: 'team', label: 'Team', icon: 'fas fa-users' },
                { id: 'projects', label: 'Projects', icon: 'fas fa-project-diagram' },
                { id: 'calendar', label: 'Calendar', icon: 'fas fa-calendar' },
                { id: 'reports', label: 'Reports', icon: 'fas fa-chart-bar' },
                { id: 'settings', label: 'Settings', icon: 'fas fa-cog' }
            ];

            return (
                <div className="sidebar">
                    <div className="logo">
                        <h1><i className="fas fa-tasks"></i>FLOW</h1>
                    </div>
                    <div className="nav-items">
                        {navItems.map(item => (
                            <div 
                                key={item.id}
                                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(item.id)}
                            >
                                <i className={item.icon}></i>
                                <span>{item.label}</span>
                            </div>
                        ))}
                    </div>
                    <div className="sidebar-footer">
                        <p>© 2025 Flow</p>
                        <p>All rights reserved</p>
                    </div>
                </div>
            );
        }

        // Header component
        function Header() {
            return (
                <div className="header">
                    <h2>Task Management Dashboard</h2>
                    <div className="search-box">
                        <i className="fas fa-search"></i>
                        <input type="text" placeholder="Search tasks, projects..." />
                    </div>
                    <div className="user-info">
                        <div className="user-avatar">AR</div>
                        <div>
                            <div>ADITHYAN ROBERT</div>
                            <div style={{fontSize: '12px', color: '#7f8c8d'}}>Admin</div>
                        </div>
                    </div>
                </div>
            );
        }

        // DashboardStats component
        function DashboardStats() {
            return (
                <div className="dashboard-cards">
                    {stats.map(stat => (
                        <div className="card stat-card" key={stat.title}>
                            <div className="stat-icon" style={{backgroundColor: stat.color}}>
                                <i className={stat.icon} style={{color: 'white'}}></i>
                            </div>
                            <div className="stat-text">
                                <h3>{stat.value}</h3>
                                <p>{stat.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            );
        }

        // TeamMembers component
        function TeamMembers() {
            return (
                <div className="team-section">
                    <div className="section-header">
                        <h3 className="section-title">Team Members</h3>
                        <a className="view-all">View All</a>
                    </div>
                    <div className="team-grid">
                        {teamMembersData.map(member => (
                            <div className="team-member" key={member.id}>
                                <div className="member-avatar" style={{backgroundColor: member.color}}>
                                    {member.name.charAt(0)}
                                </div>
                                <div className="member-name">{member.name}</div>
                                <div className="member-role">{member.role}</div>
                                <div className="member-stats">
                                    <div className="stat">
                                        <div className="stat-value">{member.tasksCompleted}</div>
                                        <div className="stat-label">Completed</div>
                                    </div>
                                    <div className="stat">
                                        <div className="stat-value">{member.ongoingTasks}</div>
                                        <div className="stat-label">Ongoing</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );
        }

        // Tasks component
        function Tasks({ tasks, setTasks }) {
            const [showModal, setShowModal] = useState(false);
            const [newTask, setNewTask] = useState({
                title: '',
                assignee: '',
                dueDate: '',
                priority: 'medium',
                completed: false
            });

            const getPriorityClass = (priority) => {
                switch(priority) {
                    case 'high': return 'priority-high';
                    case 'medium': return 'priority-medium';
                    case 'low': return 'priority-low';
                    default: return '';
                }
            };

            const handleAddTask = () => {
                const task = {
                    ...newTask,
                    id: tasks.length + 1,
                    dueDate: newTask.dueDate || new Date().toISOString().split('T')[0]
                };
                setTasks([...tasks, task]);
                setShowModal(false);
                setNewTask({
                    title: '',
                    assignee: '',
                    dueDate: '',
                    priority: 'medium',
                    completed: false
                });
            };

            const toggleTaskCompletion = (taskId) => {
                setTasks(tasks.map(task => 
                    task.id === taskId ? { ...task, completed: !task.completed } : task
                ));
            };

            return (
                <div className="team-section">
                    <div className="section-header">
                        <h3 className="section-title">Recent Tasks</h3>
                        <div>
                            <button className="add-task-btn" onClick={() => setShowModal(true)}>
                                <i className="fas fa-plus"></i> Add Task
                            </button>
                        </div>
                    </div>
                    <div className="tasks-list">
                        <div className="task-header">
                            <div>Tasks</div>
                            <div>Priority</div>
                        </div>
                        {tasks.map(task => (
                            <div className="task-item" key={task.id}>
                                <input 
                                    type="checkbox" 
                                    className="task-checkbox" 
                                    checked={task.completed}
                                    onChange={() => toggleTaskCompletion(task.id)}
                                />
                                <div className="task-info">
                                    <div className="task-title" style={{textDecoration: task.completed ? 'line-through' : 'none'}}>
                                        {task.title}
                                    </div>
                                    <div className="task-details">
                                        <div className="task-detail">
                                            <i className="fas fa-user"></i>
                                            {task.assignee}
                                        </div>
                                        <div className="task-detail">
                                            <i className="fas fa-calendar"></i>
                                            {task.dueDate}
                                        </div>
                                    </div>
                                </div>
                                <div className={`task-priority ${getPriorityClass(task.priority)}`}>
                                    {task.priority.toUpperCase()}
                                </div>
                            </div>
                        ))}
                    </div>

                    {showModal && (
                        <div className="modal-overlay">
                            <div className="modal">
                                <div className="modal-header">
                                    <h3>Add New Task</h3>
                                    <i className="fas fa-times" onClick={() => setShowModal(false)} style={{cursor: 'pointer'}}></i>
                                </div>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label>Task Title</label>
                                        <input 
                                            type="text" 
                                            value={newTask.title}
                                            onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                                            placeholder="Enter task title"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Assign To</label>
                                        <select 
                                            value={newTask.assignee}
                                            onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                                        >
                                            <option value="">Select team member</option>
                                            {teamMembersData.map(member => (
                                                <option key={member.id} value={member.name}>{member.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Due Date</label>
                                        <input 
                                            type="date" 
                                            value={newTask.dueDate}
                                            onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Priority</label>
                                        <select 
                                            value={newTask.priority}
                                            onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                                        >
                                            <option value="high">High</option>
                                            <option value="medium">Medium</option>
                                            <option value="low">Low</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button className="btn btn-primary" onClick={handleAddTask}>Add Task</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            );
        }

        // MainContent component
        function MainContent({ activeTab }) {
            const [tasks, setTasks] = useState(initialTasks);

            return (
                <div className="main-content">
                    <Header />
                    {activeTab === 'dashboard' && (
                        <>
                            <DashboardStats />
                            <TeamMembers />
                            <Tasks tasks={tasks} setTasks={setTasks} />
                        </>
                    )}
                    {activeTab === 'team' && <TeamMembers />}
                    {activeTab === 'projects' && (
                        <div className="team-section">
                            <div className="section-header">
                                <h3 className="section-title">Projects</h3>
                            </div>
                            <div className="card">
                                <p>Project management features coming soon...:3</p>
                            </div>
                        </div>
                    )}
                    {activeTab === 'calendar' && (
                        <div className="team-section">
                            <div className="section-header">
                                <h3 className="section-title">Calendar</h3>
                            </div>
                            <div className="card">
                                <p>Calendar integration coming soon...:3</p>
                            </div>
                        </div>
                    )}
                    {activeTab === 'reports' && (
                        <div className="team-section">
                            <div className="section-header">
                                <h3 className="section-title">Reports</h3>
                            </div>
                            <div className="card">
                                <p>Reporting dashboard coming soon...:3</p>
                            </div>
                        </div>
                    )}
                    {activeTab === 'settings' && (
                        <div className="team-section">
                            <div className="section-header">
                                <h3 className="section-title">Settings</h3>
                            </div>
                            <div className="card">
                                <p>Settings panel coming sooooonnnnn</p>
                            </div>
                        </div>
                    )}
                </div>
            );
        }

        // App component
        function App() {
            const [activeTab, setActiveTab] = useState('dashboard');

            return (
                <div className="app">
                    <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                    <MainContent activeTab={activeTab} />
                </div>
            );
        }

        // Render the App
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);