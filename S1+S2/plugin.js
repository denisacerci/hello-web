class Software {
    constructor(name) {
        this.name = name;
    }

    run() {
        console.log(`${this.name} is running`);
    }
}


class Plugin {
    constructor(description) {
        this.description = description;
    }

    install() {
        console.log(`Plugin "${this.description}" installed`);
    }
}

class Browser extends Software {
    constructor(name) {
        super(name); 
        this.plugins = [];
    }

    addPlugin(plugin) {
        this.plugins.push(plugin);
        console.log(`Added plugin: ${plugin.description}`);
    }

    installPlugins() {
        console.log(`Installing all plugins for ${this.name}...`);
        this.plugins.forEach(p => p.install());
    }
}

const chrome = new Browser("Google Chrome");

const adblock = new Plugin("AdBlock");
const darkMode = new Plugin("Dark Mode");
const translator = new Plugin("Google Translate");

chrome.addPlugin(adblock);
chrome.addPlugin(darkMode);
chrome.addPlugin(translator);

chrome.run();
chrome.installPlugins();
