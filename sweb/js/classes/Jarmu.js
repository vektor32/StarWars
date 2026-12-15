class Jarmu extends Adatok {
    #model;
    #manufacturer;
    #cost;
    #maxSpeed;
    #crew;

    constructor(name, model, manufacturer, cost, maxSpeed, crew, url, kepes) {
        super(name, url, kepes);
        this.setModel(model);
        this.setManufacturer(manufacturer);
        this.setCost(cost);
        this.setMaxSpeed(maxSpeed);
        this.setCrew(crew);
    }

    getModel() {
        return this.#model;
    }

    setModel(model) {
        this.#model = model;
    }

    getManufacturer() {
        return this.#manufacturer;
    }

    setManufacturer(manufacturer) {
        this.#manufacturer = manufacturer;
    }

    getCost() {
        return this.#cost;
    }

    setCost(cost) {
        this.#cost = cost;
    }

    getMaxSpeed() {
        return this.#maxSpeed;
    }

    setMaxSpeed(maxSpeed) {
        this.#maxSpeed = maxSpeed;
    }

    getCrew() {
        return this.#crew;
    }

    setCrew(crew) {
        this.#crew = crew;
    }

    toString() {
        return `Jarmu (${super.toString()}, Model: ${this.#model}, Manufacturer: ${this.#manufacturer}, Cost: ${this.#cost}, Max Speed: ${this.#maxSpeed}, Crew: ${this.#crew})`;
    }
}