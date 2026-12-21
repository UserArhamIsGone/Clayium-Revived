let tabs = [];
let activeId = null;
let nextId = 1;

let historyData = load("creativum_history", []);
let bookmarks = load("creativum_bookmarks", []);
let downloads = load("creativum_downloads", []);

let settings = {
    engine: "Google",
    homepage: GOOGLE_HOME,
    autoVPN: false,
    ...load("creativum_settings", {})
};
