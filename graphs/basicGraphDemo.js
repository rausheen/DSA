// adding , deleting vertices n edge
// graphs traversing bfs, dfs
//MST (Prim's algo)
//cycle detection
//Shortes path(dijkastra's algo)

class Graph {
    constructor() {
        this.adjList = new Map();
    }


    addVertex(vertex) {
        if (!this.adjList.has(vertex)) {
            this.adjList.set(vertex, []);
        }
        console.log(this.adjList);
    }
    addEdge(v1, v2, weight = 1, directed = false) {
        if (this.adjList.has(v1) && this.adjList.has(v2)) {
            this.adjList.get(v1).push({ Node: v2, weight });
            if (!directed) {
                this.adjList.get(v2).push({ Node: v1, weight });
            }
            console.log("After adding edges----------------------");
            console.log(this.adjList);
        }
    }
    removeEdges(v1, v2, directed = false) {
        this.adjList.set(v1, this.adjList.get(v1).filter(edge => edge.Node !== v2));
        if (!directed) {
            this.adjList.set(v2, this.adjList.get(v2).filter(edge => edge.Node !== v1));
        }
    }

    removeVertex(vertex) {
        this.adjList.delete(vertex);
        for (let [key, edges] of this.adjList) {
            this.adjList.set(key, edges.filter(edge => edge.Node !== vertex))
        }
    }
}

var g = new Graph();
var vertices = [0, 1, 2, 3];
vertices.forEach((v) => g.addVertex(v));

//undirected graph
g.addEdge(0, 1, 4);
g.addEdge(0, 2, 1);
g.addEdge(1, 2, 2);
