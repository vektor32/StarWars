class Adatok {
    #name;
    #url;

    constructor(name, url) {
        this.setName(name);
        this.setUrl(url);
    }

    getName() {
        return this.#name;
    }

    setName(name) {
        this.#name = name;
    }

    getUrl() {
        return this.#url;
    }

    setUrl(url) {
        this.#url = url;
    }

    toString() {
        return `Name: ${this.#name}, URL: ${this.#url}`;
    }
}