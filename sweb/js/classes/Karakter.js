class Karakter extends Adatok {
    #height;
    #birth_year;
    #gender;
    #homeworld;

    constructor(name, height, birth_year, gender, homeworld, url, kepes) {
        super(name, url, kepes);
        this.setHeight(height);
        this.setBirth_year(birth_year);
        this.setGender(gender);
        this.setHomeworld(homeworld);
    }

    getHeight() {
        return this.#height;
    }

    setHeight(height) {
        this.#height = height;
    }

    getBirth_year() {
        return this.#birth_year;
    }

    setBirth_year(birth_year) {
        this.#birth_year = birth_year;
    }

    getGender() {
        return this.#gender;
    }

    setGender(gender) {
        this.#gender = gender;
    }

    getHomeworld() {
        return this.#homeworld;
    }

    setHomeworld(homeworld) {
        this.#homeworld = homeworld;
    }

    toString() {
        return `Karakter (${super.toString()}, Height: ${this.#height}, Birth Year: ${this.#birth_year}, Gender: ${this.#gender}, Homeworld: ${this.#homeworld})`;
    }
}