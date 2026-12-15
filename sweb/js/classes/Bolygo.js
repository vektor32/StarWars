class Bolygo extends Adatok {
    #rotation_period;
    #climate;
    #terrain;
    #population;

    constructor(name, rotation_period, climate, terrain, population, url, kepes) {
        super(name, url, kepes);
        this.setRotation_period(rotation_period);
        this.setClimate(climate);
        this.setTerrain(terrain);
        this.setPopulation(population);
    }

    getRotation_period() {
        return this.#rotation_period;
    }

    setRotation_period(rotation_period) {
        this.#rotation_period = rotation_period;
    }

    getClimate() {
        return this.#climate;
    }

    setClimate(climate) {
        this.#climate = climate;
    }

    getTerrain() {
        return this.#terrain;
    }

    setTerrain(terrain) {
        this.#terrain = terrain;
    }

    getPopulation() {
        return this.#population;
    }

    setPopulation(population) {
        this.#population = population;
    }

    toString() {
        return `Bolygo (${super.toString()}, Rotation Period: ${this.#rotation_period}, Climate: ${this.#climate}, Terrain: ${this.#terrain}, Population: ${this.#population})`;
    }
}