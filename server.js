const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json({ limit: '50mb' }));

function initDataFile() {
    if (!fs.existsSync(DATA_FILE)) {
        const defaultData = {
            habits: [
                {
                    id: 1,
                    title: 'Утренняя зарядка',
                    icon: 'icons/dumbbell.svg',
                    category: 'health',
                    categoryName: 'Здоровье',
                    frequency: 'daily',
                    reminder: false,
                    note: '',
                    completedToday: false,
                    currentProgress: 15,
                    targetProgress: 20
                },
                {
                    id: 2,
                    title: 'Чтение книг',
                    icon: 'icons/book-open.svg',
                    category: 'productivity',
                    categoryName: 'Развитие',
                    frequency: 'daily',
                    reminder: true,
                    note: 'Минимум 30 минут в день',
                    completedToday: false,
                    currentProgress: 18,
                    targetProgress: 20
                },
                {
                    id: 3,
                    title: 'Медитация',
                    icon: 'icons/leaf.svg',
                    category: 'mindfulness',
                    categoryName: 'Осознанность',
                    frequency: 'daily',
                    reminder: false,
                    note: '',
                    completedToday: false,
                    currentProgress: 13,
                    targetProgress: 20
                }
            ],
            profile: {
                name: 'Иван Иванов',
                email: 'ivan.ivanov@example.com',
                phone: '+7 (999) 123-45-67',
                motto: 'Каждый день — это новая возможность стать лучше!',
                goal: '',
                registrationDate: '15 января 2024',
                activeDays: 156,
                level: 'Эксперт'
            },
            settings: {
                dailyReminders: true,
                weeklyReport: true,
                achievements: false,
                emailNotifications: true,
                pushNotifications: true,
                autoComplete: true,
                showPercent: true,
                showMotivation: true,
                publicProfile: true,
                publicStats: false,
                allowFriends: false
            }
        };
        fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
    }
}

function readData() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading data:', error);
        return { habits: [], profile: {}, settings: {} };
    }
}

function writeData(data) {
    try {
        const jsonString = JSON.stringify(data, null, 2);
        fs.writeFileSync(DATA_FILE, jsonString, 'utf8');
        console.log(`Data written successfully. File size: ${jsonString.length} bytes`);
        return true;
    } catch (error) {
        console.error('Error writing data:', error.message);
        console.error('Stack:', error.stack);
        return false;
    }
}

initDataFile();

app.get('/api/habits', (req, res) => {
    const data = readData();
    res.json(data.habits || []);
});

app.get('/api/habits/:id', (req, res) => {
    const data = readData();
    const habit = data.habits.find(h => h.id === parseInt(req.params.id));
    if (habit) {
        res.json(habit);
    } else {
        res.status(404).json({ error: 'Habit not found' });
    }
});

app.post('/api/habits', (req, res) => {
    const data = readData();
    const newHabit = {
        ...req.body,
        id: Date.now() + Math.floor(Math.random() * 1000),
        completedToday: req.body.completedToday || false,
        currentProgress: req.body.currentProgress || 0,
        targetProgress: req.body.targetProgress || 20
    };
    data.habits.push(newHabit);
    if (writeData(data)) {
        res.status(201).json(newHabit);
    } else {
        res.status(500).json({ error: 'Failed to save habit' });
    }
});

app.put('/api/habits/:id', (req, res) => {
    const data = readData();
    const index = data.habits.findIndex(h => h.id === parseInt(req.params.id));
    if (index !== -1) {
        data.habits[index] = { ...data.habits[index], ...req.body };
        if (writeData(data)) {
            res.json(data.habits[index]);
        } else {
            res.status(500).json({ error: 'Failed to update habit' });
        }
    } else {
        res.status(404).json({ error: 'Habit not found' });
    }
});

app.patch('/api/habits/:id', (req, res) => {
    const data = readData();
    const index = data.habits.findIndex(h => h.id === parseInt(req.params.id));
    if (index !== -1) {
        data.habits[index] = { ...data.habits[index], ...req.body };
        if (writeData(data)) {
            res.json(data.habits[index]);
        } else {
            res.status(500).json({ error: 'Failed to update habit' });
        }
    } else {
        res.status(404).json({ error: 'Habit not found' });
    }
});

app.delete('/api/habits/:id', (req, res) => {
    const data = readData();
    const index = data.habits.findIndex(h => h.id === parseInt(req.params.id));
    if (index !== -1) {
        data.habits.splice(index, 1);
        if (writeData(data)) {
            res.json({ message: 'Habit deleted successfully' });
        } else {
            res.status(500).json({ error: 'Failed to delete habit' });
        }
    } else {
        res.status(404).json({ error: 'Habit not found' });
    }
});

app.get('/api/profile', (req, res) => {
    const data = readData();
    const profile = data.profile || {};
    console.log('GET /api/profile - returning profile with fields:', Object.keys(profile));
    res.json(profile);
});

app.put('/api/profile', (req, res) => {
    try {
        const data = readData();
        if (!data.profile) {
            data.profile = {};
        }
        
        const hasAvatar = !!req.body.avatar;
        const avatarLength = req.body.avatar ? req.body.avatar.length : 0;
        console.log('Received profile update with fields:', Object.keys(req.body));
        console.log('Profile data before update - name:', data.profile.name, 'email:', data.profile.email);
        
        data.profile = { ...data.profile, ...req.body };
        console.log('Profile data after merge - name:', data.profile.name, 'email:', data.profile.email);
        
        if (writeData(data)) {
            console.log(`Profile updated successfully. Avatar: ${hasAvatar ? 'yes' : 'no'}, length: ${avatarLength}`);
            const savedData = readData();
            console.log(`Saved profile fields:`, Object.keys(savedData.profile));
            console.log(`Saved profile name:`, savedData.profile.name);
            console.log(`Saved profile email:`, savedData.profile.email);
            res.json(data.profile);
        } else {
            console.error('Failed to write profile data to file');
            res.status(500).json({ error: 'Failed to update profile' });
        }
    } catch (error) {
        console.error('Error in PUT /api/profile:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/settings', (req, res) => {
    const data = readData();
    res.json(data.settings || {});
});

app.put('/api/settings', (req, res) => {
    const data = readData();
    data.settings = { ...data.settings, ...req.body };
    if (writeData(data)) {
        res.json(data.settings);
    } else {
        res.status(500).json({ error: 'Failed to update settings' });
    }
});

app.listen(PORT, () => {
    console.log(`API Server running on http://localhost:${PORT}`);
    console.log(`Available endpoints:`);
    console.log(`  GET    /api/habits`);
    console.log(`  GET    /api/habits/:id`);
    console.log(`  POST   /api/habits`);
    console.log(`  PUT    /api/habits/:id`);
    console.log(`  PATCH  /api/habits/:id`);
    console.log(`  DELETE /api/habits/:id`);
    console.log(`  GET    /api/profile`);
    console.log(`  PUT    /api/profile`);
    console.log(`  GET    /api/settings`);
    console.log(`  PUT    /api/settings`);
});

