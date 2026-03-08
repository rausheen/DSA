//prim algorithm for graph

class Citymap {
    constructor() {
        this.nodes=new Map();
    }

    addNode(node) {
        this.nodes.set(node, new Map());
    }

    addEdge(node1, node2, weight) {
        this.nodes.get(node1).set(node2, weight);
        this.nodes.get(node2).set(node1, weight);
    }
    prims(startNode) {
        let visited = new Set();
        let distance = new Map();
        let parents = new Map();

        for (let node of this.nodes.keys()) {
            distance.set(node,Infinity);
            
        }
        distance.set(startNode,0);

        while (visited.size < this.nodes.size){

            let currentNode =null;
            let minDistance =Infinity;

            for (let[node,dist] of distance){
                if (!visited.has(node) && dist < minDistance) {
                    minDistance = dist;
                    currentNode = node;
                }
            }
            if (currentNode === null) break;

            visited.add(currentNode);

            for (let[neighbor,weight] of this.nodes.get(currentNode)){
                if (!visited.has(neighbor) && weight < distance.get(neighbor)) {
                distance.set(neighbor,weight);
                parents.set(neighbor,currentNode);
            }
        }
    }
    console.log("Minimum Spanning Tree (MST):");

    console.log('Visited Nodes:', visited);
    for (let[child,parentNode] of parents){
            console.log(`${parentNode} > (${distance.get(child)}-> ${child})`);
        }
        return parents;
    }    
}

// Example usage
let cityMap = new Citymap();
const locations = ['home', 'mall', 'office', 'hospital', 'school', 'supermarket','gym','park'];
locations.forEach(location => cityMap.addNode(location));

// Adding edges with weights (distances)
cityMap.addEdge('home', 'mall', 5);
cityMap.addEdge('home', 'office', 10);
cityMap.addEdge('supermarket', 'mall', 3);
cityMap.addEdge('supermarket', 'hospital', 7);
cityMap.addEdge('school', 'hospital', 2);
cityMap.addEdge('school', 'gym', 4);
cityMap.addEdge('park', 'gym', 6);
cityMap.addEdge('park', 'office', 8);


// Run Prim's algorithm starting from 'home'
cityMap.prims('home');

