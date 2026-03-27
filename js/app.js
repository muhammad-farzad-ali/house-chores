import { getConfigNames, loadConfig, loadAllConfigs } from './config.js';
import { getSelectedConfig, setSelectedConfig } from './state.js';
import { runEngine } from './engine.js';
import { renderConfigSelector, renderMembers, renderCategories, renderCurrentWeek, renderNextWeek } from './ui.js';

let currentConfig = null;

async function init() {
    const loaded = await loadAllConfigs();
    if (!loaded) {
        console.error('Failed to load configs');
        return;
    }
    
    const configNames = getConfigNames();
    let selected = getSelectedConfig();
    
    if (!selected || !configNames.includes(selected)) {
        selected = configNames[0] || 'default';
        setSelectedConfig(selected);
    }
    
    renderConfigSelector(configNames, selected, handleConfigChange);
    
    await loadConfigAndRender(selected);
}

async function handleConfigChange(configName) {
    setSelectedConfig(configName);
    await loadConfigAndRender(configName);
}

async function loadConfigAndRender(configName) {
    currentConfig = await loadConfig(configName);
    
    if (!currentConfig) {
        console.error('Failed to load config:', configName);
        return;
    }
    
    const assignments = runEngine(currentConfig);
    
    renderMembers(currentConfig.members);
    renderCategories(currentConfig.categories);
    renderCurrentWeek(assignments);
    renderNextWeek(assignments);
}

init();
