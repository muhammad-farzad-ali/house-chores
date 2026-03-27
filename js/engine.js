export function flattenChores(categories) {
    const chores = [];
    for (const [category, items] of Object.entries(categories)) {
        for (const item of items) {
            chores.push({ category, name: item });
        }
    }
    return chores;
}

export function distributeRoundRobin(chores, members, weekOffset) {
    const assignments = members.map(member => ({ member, chores: [] }));
    
    for (let i = 0; i < chores.length; i++) {
        const memberIndex = (i + weekOffset) % members.length;
        assignments[memberIndex].chores.push(chores[i]);
    }
    
    return assignments;
}

export function calculateWeekIndex(startDate) {
    const start = new Date(startDate);
    const now = new Date();
    const diffTime = now - start;
    const diffWeeks = Math.floor(diffTime / (7 * 24 * 60 * 60 * 1000));
    return Math.max(0, diffWeeks);
}

export function generateAssignments(config) {
    const members = config.members;
    const categories = config.categories;
    const rules = config.rules;
    const startDate = config.startDate || '2025-01-01';
    
    const weekIndex = calculateWeekIndex(startDate);
    const chores = flattenChores(categories);
    const weekOffset = weekIndex % members.length;
    
    const currentWeek = distributeRoundRobin(chores, members, weekOffset);
    const nextWeek = distributeRoundRobin(chores, members, weekOffset + 1);
    
    return {
        currentWeek,
        nextWeek,
        weekIndex,
        rules,
        startDate
    };
}

export function runEngine(config) {
    const assignments = generateAssignments(config);
    return assignments;
}
