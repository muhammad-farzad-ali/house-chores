let configList = [];
let loadedConfigs = {};

export async function loadManifest() {
    try {
        const response = await fetch('configs/manifest.json');
        if (!response.ok) throw new Error('Failed to load manifest');
        const manifest = await response.json();
        configList = manifest.configs || [];
    } catch (error) {
        console.error('Error loading manifest:', error);
        configList = [];
    }
}

export function getConfigNames() {
    return configList;
}

export function getDisplayName(filename) {
    const name = filename.replace('.json', '');
    return name.charAt(0).toUpperCase() + name.slice(1);
}

export async function loadConfig(filename) {
    if (loadedConfigs[filename]) {
        return loadedConfigs[filename];
    }
    
    try {
        const response = await fetch(`configs/${filename}.json`);
        if (!response.ok) {
            throw new Error(`Failed to load ${filename}`);
        }
        const data = await response.json();
        loadedConfigs[filename] = data;
        return data;
    } catch (error) {
        console.error(`Error loading config ${filename}:`, error);
        return null;
    }
}

export async function loadAllConfigs() {
    await loadManifest();
    if (configList.length === 0) return false;
    
    const promises = configList.map(filename => loadConfig(filename));
    const results = await Promise.all(promises);
    return results.every(r => r !== null);
}
