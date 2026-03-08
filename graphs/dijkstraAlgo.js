class CityMap {
    constructor() {
        this.nodes = new Map();

    }
    addNode(node) {
        this.nodes.set(node, new Map());
    }

    addEdge(node1, node2, weight) {
        this.nodes.get(node1).set(node2, weight);
        this.nodes.get(node2).set(node1, weight);
    }
    dijkstra(startNode, targetNode) {
        let distance = new Map();
        let previous = new Map();
        let queue = new Set(this.nodes.keys());

        //initialize distance to infinity, except the start node
        for (let node of queue) {
            distance.set(node, Infinity);
            previous.set(node, null);
        }
        distance.set(startNode, 0);
        console.log("queue", queue);
        console.log("distance", distance);
        while (queue.size > 0) {
            let currentNode = [...queue].reduce((a, b) => distance.get(a) < distance.get(b) ? a : b);
            console.log("CurrentNode", currentNode);
            if (currentNode === targetNode) break;
            queue.delete(currentNode);

            // Update distances for neighboring nodes
            for (let neighbor of this.nodes.get(currentNode).keys()) {
                if (queue.has(neighbor)) {
                    let newDistance = distance.get(currentNode) + this.nodes.get(currentNode).get(neighbor);
                    if (newDistance < distance.get(neighbor)) {
                        distance.set(neighbor, newDistance);
                        previous.set(neighbor, currentNode);
                        console.log("Distance in if condition", distance);
                        console.log("previous in if condition", previous);
                        console.log("If Condition", queue);
                    }
                }
            }

        }
        // agar target unreachable ho
        if (distance.get(targetNode) === Infinity) {
            return { path: [], distance: "No Path Found" };
        }

        let path = [];
        let step = targetNode;

        while (step !== null) {
            path.unshift(step);
            step = previous.get(step);
        }

        return { path, distance: distance.get(targetNode) };

    }
}

let citymap = new CityMap();
const locations = ['home', 'supermarket', 'office', 'park', 'gym', 'school', 'hospital', 'mall'];
locations.forEach(location => citymap.addNode(location));

citymap.addEdge('home', 'supermarket', 2);
citymap.addEdge('home', 'mall', 5);
citymap.addEdge('home', 'office', 4);
citymap.addEdge('supermarket', 'office', 3);
citymap.addEdge('supermarket', 'mall', 1);
citymap.addEdge('supermarket', 'park', 2);
citymap.addEdge('mall', 'park', 6);
citymap.addEdge('office', 'park', 2);
citymap.addEdge('office', 'gym', 4);
citymap.addEdge('park', 'gym', 1);
citymap.addEdge('park', 'school', 3);
citymap.addEdge('gym', 'school', 2);
citymap.addEdge('gym', 'hospital', 5);


let result = citymap.dijkstra("home", "hospital");

console.log("Shorted Path:", result.path);
console.log("Shorted Path:", result.distance + "Km");