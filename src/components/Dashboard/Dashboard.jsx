import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import StatsOverview from './StatsOverview';
import Filters from './Filters';
import HabitList from './HabitList';
import styles from './Dashboard.module.css';

function Dashboard() {
    const [filter, setFilter] = useState('all');

    return (
        <section className={styles.dashboard}>
            <StatsOverview />
            <Filters filter={filter} setFilter={setFilter} />
            <HabitList filter={filter} />
        </section>
    );
}

export default Dashboard;

