import { getDisplayName } from './config.js';

export function renderConfigSelector(configNames, selectedConfig, onChange) {
    const select = document.getElementById('configSelect');
    select.innerHTML = '';
    
    for (const name of configNames) {
        const option = document.createElement('option');
        option.value = name;
        option.textContent = getDisplayName(name);
        if (name === selectedConfig) {
            option.selected = true;
        }
        select.appendChild(option);
    }
    
    select.onchange = (e) => {
        onChange(e.target.value);
    };
}

export function renderMembers(members) {
    const list = document.getElementById('membersList');
    list.innerHTML = '';
    
    for (const member of members) {
        const li = document.createElement('li');
        li.className = 'flex items-center text-gray-700';
        li.innerHTML = `<span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>${member}`;
        list.appendChild(li);
    }
}

export function renderCategories(categories) {
    const container = document.getElementById('categoriesList');
    container.innerHTML = '';
    
    for (const [category, items] of Object.entries(categories)) {
        const details = document.createElement('details');
        details.className = 'group';
        
        const summary = document.createElement('summary');
        summary.className = 'cursor-pointer flex justify-between items-center font-medium text-gray-700 list-none';
        summary.innerHTML = `
            <span>${category}</span>
            <span class="transform group-open:rotate-180 transition-transform">▼</span>
        `;
        
        const ul = document.createElement('ul');
        ul.className = 'mt-2 ml-4 text-sm text-gray-600 space-y-1';
        
        for (const item of items) {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
        }
        
        details.appendChild(summary);
        details.appendChild(ul);
        container.appendChild(details);
    }
}

export function renderCurrentWeek(assignments) {
    const grid = document.getElementById('currentWeekGrid');
    const badge = document.getElementById('currentWeekBadge');
    
    grid.innerHTML = '';
    badge.textContent = `Week ${assignments.weekIndex + 1}`;
    
    for (const { member, chores } of assignments.currentWeek) {
        if (chores.length === 0) continue;
        
        const card = document.createElement('div');
        card.className = 'bg-blue-50 rounded-lg p-3 border border-blue-100';
        
        const memberName = document.createElement('h3');
        memberName.className = 'font-semibold text-blue-900 mb-2';
        memberName.textContent = member;
        
        const choreList = document.createElement('ul');
        choreList.className = 'space-y-1';
        
        for (const chore of chores) {
            const li = document.createElement('li');
            li.className = 'text-sm text-blue-800';
            li.textContent = `• ${chore.name} (${chore.category})`;
            choreList.appendChild(li);
        }
        
        card.appendChild(memberName);
        card.appendChild(choreList);
        grid.appendChild(card);
    }
}

export function renderNextWeek(assignments) {
    const grid = document.getElementById('nextWeekGrid');
    
    grid.innerHTML = '';
    
    for (const { member, chores } of assignments.nextWeek) {
        if (chores.length === 0) continue;
        
        const card = document.createElement('div');
        card.className = 'bg-gray-50 rounded-lg p-3 border border-gray-200';
        
        const memberName = document.createElement('h3');
        memberName.className = 'font-semibold text-gray-700 mb-2';
        memberName.textContent = member;
        
        const choreList = document.createElement('ul');
        choreList.className = 'space-y-1';
        
        for (const chore of chores) {
            const li = document.createElement('li');
            li.className = 'text-sm text-gray-600';
            li.textContent = `• ${chore.name} (${chore.category})`;
            choreList.appendChild(li);
        }
        
        card.appendChild(memberName);
        card.appendChild(choreList);
        grid.appendChild(card);
    }
}
