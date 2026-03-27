const STORAGE_KEYS = {
    SELECTED_CONFIG: 'choreScheduler_selectedConfig'
};

export function getSelectedConfig() {
    return localStorage.getItem(STORAGE_KEYS.SELECTED_CONFIG) || '';
}

export function setSelectedConfig(configName) {
    localStorage.setItem(STORAGE_KEYS.SELECTED_CONFIG, configName);
}
