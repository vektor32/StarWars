class Film extends Adatok {
    #id;
    #director;
    #producer;
    #release_date;

    constructor(title, id, director, producer, release_date, url, kepes) {
        super(title, url, kepes);
        this.setId(id);
        this.setDirector(director);
        this.setProducer(producer);
        this.setRelease_date(release_date);
    }

    getTitle() {
        return this.getName();
    }

    setTitle(title) {
        this.setName(title);
    }

    getId() {
        return this.#id;
    }

    setId(id) {
        this.#id = id;
    }

    getDirector() {
        return this.#director;
    }

    setDirector(director) {
        this.#director = director;
    }

    getProducer() {
        return this.#producer;
    }

    setProducer(producer) {
        this.#producer = producer;
    }

    getRelease_date() {
        return this.#release_date;
    }

    setRelease_date(release_date) {
        this.#release_date = release_date;
    }

    toString() {
        return `Film (${super.toString()}, ID: ${this.#id}, Director: ${this.#director}, Producer: ${this.#producer}, Release Date: ${this.#release_date})`;
    }
}