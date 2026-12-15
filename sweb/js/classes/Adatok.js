class Adatok {
    #name;
    #url;
    #kepes;

    constructor(name, url, kepes) {
        this.setName(name);
        this.setUrl(url);
        this.setKepes(kepes)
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
    getKepes() {
        return this.#kepes;
    }

    setKepes(kepes) {
        this.#kepes = kepes;
    }

    toString() {
        return `Name: ${this.#name}, URL: ${this.#url}`;
    }
}