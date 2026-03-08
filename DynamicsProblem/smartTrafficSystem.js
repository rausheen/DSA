//smartTrafficSystem logic

class PriorityQueue {
    constructor() {

    }
    enqueue() {

    }
    dequeue() {

    }
    isEmpty() {

    }
}

class smartTrafficSystem {
    constructor() {
        this.graph = [];
        this.vehicles = [];
        this.vehiclePriority = {
            "ambulance": 0.5,
            "firetruck": 0.6,
            "bus": 1.0,
            "car": 1.2,
            "bike": 1.5,
        };
        this.intersections = ["a", "b", "c", "d", "e"]
    }
    addroad(u, v, weight, isBusLane = false) {

        if (!this.graph[u]) this.graph[u] = [];
        if (!this.graph[v]) this.graph[v] = [];

        this.graph[u].push({ node: v, weight, isBusLane });
        this.graph[v].push({ node: u, weight, isBusLane });
    }
    updateRoad(u, v, newweight) {
        if (this.graph[u]) {
            this.graph[u].forEach(road => {
                if (road.node === v) road.weight = newweight;
            })
        }

        if (this.graph[v]) {
            this.graph[v].forEach(road => {
                if (road.node === u) road.weight = newweight;
            })
        }
    }

    blockRoad(v, u) {
        if (this.graph[u]) {
            this.graph[u] = this.graph[u].filter(road => road.node !== v);
        }
        if (this.graph[v]) {
            this.graph[v] = this.graph[v].filter(road => road.node !== u);
        }
        console.log(`Road blocked: ${u}<->${v}`);
        this.recalculatePath();
    }
    recalculatePath() {

    }

    findBestRoutes() {

    }

    addVehicle(name, vehicleType) {
        let start = this.intersections[Math.floor(Math.random() * this.intersections.length)];

        let destination;
        do {
            destination = this.intersections[Math.floor(Math.random() * this.intersections.length)];
        } while (destination === start)
        console.log("start: ", start, "Destination:", destination);
        let bestRoute = this.findBestRoutes(start, destination, vehicleType);
        this.vehicles.push({ name, vehicleType, position: start, destination, path: bestRoute })
    }

    moveVehicle() {

    }

    displayTrafficState() {

    }

    runSimulation() {
    }
}

const TrafficSystem = new smartTrafficSystem();

TrafficSystem.addroad("a", "b", 3);
TrafficSystem.addroad("a", "c", 5);
TrafficSystem.addroad("b", "d", 2);
TrafficSystem.addroad("c", "e", 1, true);
TrafficSystem.addroad("d", "e", 4);

setTimeout(() => {
    TrafficSystem.updateRoad("a", "b", 6)
}, 10000);

setTimeout(() => {
    TrafficSystem.blockRoad("c", "e")
}, 10000);

for (let i = 0; i < 10; i++) {
    let type = i <= 2 ? "ambulance" : i <= 4 ? "bus" : "car";
    TrafficSystem.addVehicle(`vehicle ${i} `, type)
}
