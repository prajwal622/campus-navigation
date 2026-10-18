import { INITIAL_LOCATIONS, INITIAL_NODES, INITIAL_EDGES } from '../data/campusData.js';

const STORAGE_KEYS = {
  LOCATIONS: 'sgbit_campus_locations_v1',
  NODES: 'sgbit_campus_nodes_v1',
  EDGES: 'sgbit_campus_edges_v1'
};

export const storageService = {
  getLocations() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LOCATIONS);
      if (data) {
        let locations = JSON.parse(data);
        // Automatic migration: rename steamh_building to puc_building without duplicate
        let hasMigrated = false;
        locations = locations.filter(loc => {
          if (loc.id === 'steamh_building') {
            hasMigrated = true;
            return false;
          }
          return true;
        });
        if (!locations.some(l => l.id === 'puc_building')) {
          const pucLoc = INITIAL_LOCATIONS.find(l => l.id === 'puc_building');
          if (pucLoc) {
            locations.push(pucLoc);
            hasMigrated = true;
          }
        }
        if (hasMigrated) {
          this.saveLocations(locations);
        }
        return locations;
      }
      return [...INITIAL_LOCATIONS];
    } catch (e) {
      console.warn('Error reading locations from localStorage:', e);
      return [...INITIAL_LOCATIONS];
    }
  },

  saveLocations(locations) {
    try {
      localStorage.setItem(STORAGE_KEYS.LOCATIONS, JSON.stringify(locations));
    } catch (e) {
      console.error('Error saving locations to localStorage:', e);
    }
  },

  addLocation(location) {
    const locations = this.getLocations();
    locations.push(location);
    this.saveLocations(locations);
    return locations;
  },

  updateLocation(updatedLocation) {
    const locations = this.getLocations();
    const index = locations.findIndex(loc => loc.id === updatedLocation.id);
    if (index !== -1) {
      locations[index] = { ...locations[index], ...updatedLocation };
      this.saveLocations(locations);
    }
    return locations;
  },

  deleteLocation(locationId) {
    let locations = this.getLocations();
    locations = locations.filter(loc => loc.id !== locationId);
    this.saveLocations(locations);
    return locations;
  },

  getNodes() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NODES);
      return data ? JSON.parse(data) : [...INITIAL_NODES];
    } catch (e) {
      console.warn('Error reading nodes from localStorage:', e);
      return [...INITIAL_NODES];
    }
  },

  saveNodes(nodes) {
    try {
      localStorage.setItem(STORAGE_KEYS.NODES, JSON.stringify(nodes));
    } catch (e) {
      console.error('Error saving nodes to localStorage:', e);
    }
  },

  addNode(node) {
    const nodes = this.getNodes();
    nodes.push(node);
    this.saveNodes(nodes);
    return nodes;
  },

  updateNode(updatedNode) {
    const nodes = this.getNodes();
    const index = nodes.findIndex(n => n.id === updatedNode.id);
    if (index !== -1) {
      nodes[index] = { ...nodes[index], ...updatedNode };
      this.saveNodes(nodes);
    }
    return nodes;
  },

  deleteNode(nodeId) {
    let nodes = this.getNodes();
    nodes = nodes.filter(n => n.id !== nodeId);
    this.saveNodes(nodes);

    // Also remove connected edges
    let edges = this.getEdges();
    edges = edges.filter(e => e.from !== nodeId && e.to !== nodeId);
    this.saveEdges(edges);

    return { nodes, edges };
  },

  getEdges() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.EDGES);
      return data ? JSON.parse(data) : [...INITIAL_EDGES];
    } catch (e) {
      console.warn('Error reading edges from localStorage:', e);
      return [...INITIAL_EDGES];
    }
  },

  saveEdges(edges) {
    try {
      localStorage.setItem(STORAGE_KEYS.EDGES, JSON.stringify(edges));
    } catch (e) {
      console.error('Error saving edges to localStorage:', e);
    }
  },

  addEdge(edge) {
    const edges = this.getEdges();
    const exists = edges.some(e => 
      (e.from === edge.from && e.to === edge.to) ||
      (e.from === edge.to && e.to === edge.from)
    );
    if (!exists) {
      edges.push(edge);
      this.saveEdges(edges);
    }
    return edges;
  },

  deleteEdge(from, to) {
    let edges = this.getEdges();
    edges = edges.filter(e => !(
      (e.from === from && e.to === to) || (e.from === to && e.to === from)
    ));
    this.saveEdges(edges);
    return edges;
  },

  exportData() {
    return JSON.stringify({
      locations: this.getLocations(),
      nodes: this.getNodes(),
      edges: this.getEdges(),
      exportedAt: new Date().toISOString()
    }, null, 2);
  },

  importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (Array.isArray(data.locations)) this.saveLocations(data.locations);
      if (Array.isArray(data.nodes)) this.saveNodes(data.nodes);
      if (Array.isArray(data.edges)) this.saveEdges(data.edges);
      return true;
    } catch (e) {
      console.error('Failed to import data:', e);
      return false;
    }
  },

  resetToDefaults() {
    localStorage.removeItem(STORAGE_KEYS.LOCATIONS);
    localStorage.removeItem(STORAGE_KEYS.NODES);
    localStorage.removeItem(STORAGE_KEYS.EDGES);
    return {
      locations: [...INITIAL_LOCATIONS],
      nodes: [...INITIAL_NODES],
      edges: [...INITIAL_EDGES]
    };
  }
};
