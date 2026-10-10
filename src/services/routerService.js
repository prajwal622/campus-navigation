import { MAP_DIMENSIONS } from '../data/campusData.js';

export const routerService = {
  /**
   * Calculate Euclidean distance between two 2D points in pixels
   */
  getPixelDistance(p1, p2) {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    return Math.sqrt(dx * dx + dy * dy);
  },

  /**
   * Convert pixels to physical meters
   */
  pixelsToMeters(pixels) {
    return Math.round(pixels * MAP_DIMENSIONS.metersPerPixel);
  },

  /**
   * Estimate walking time in minutes
   */
  metersToWalkingTime(meters) {
    const totalSeconds = meters / MAP_DIMENSIONS.walkingSpeedMps;
    const minutes = Math.ceil(totalSeconds / 60);
    return Math.max(1, minutes);
  },

  /**
   * Build adjacency list from nodes and edges
   */
  buildGraph(nodes, edges) {
    const nodeMap = new Map();
    nodes.forEach(n => nodeMap.set(n.id, n));

    const adj = new Map();
    nodes.forEach(n => adj.set(n.id, []));

    edges.forEach(edge => {
      const u = nodeMap.get(edge.from);
      const v = nodeMap.get(edge.to);
      if (u && v) {
        const weight = this.getPixelDistance(u, v);
        adj.get(edge.from).push({ to: edge.to, weight });
        adj.get(edge.to).push({ to: edge.from, weight });
      }
    });

    return { nodeMap, adj };
  },

  /**
   * Find nearest node to a given (x, y) coordinate
   */
  findNearestNode(point, nodes, maxDistancePx = 250) {
    let nearest = null;
    let minDistance = Infinity;

    for (const node of nodes) {
      const dist = this.getPixelDistance(point, node);
      if (dist < minDistance && dist <= maxDistancePx) {
        minDistance = dist;
        nearest = node;
      }
    }

    return nearest;
  },

  /**
   * Find shortest path using Dijkstra's algorithm
   */
  findRoute(startNodeId, targetNodeId, nodes, edges) {
    if (!startNodeId || !targetNodeId) {
      return {
        success: false,
        message: 'Please select both starting point and destination.'
      };
    }

    if (startNodeId === targetNodeId) {
      return {
        success: false,
        message: 'Start and destination are the same location.'
      };
    }

    const { nodeMap, adj } = this.buildGraph(nodes, edges);

    if (!nodeMap.has(startNodeId)) {
      return {
        success: false,
        message: 'Starting location is not configured in the campus path network.'
      };
    }

    if (!nodeMap.has(targetNodeId)) {
      return {
        success: false,
        message: 'Destination location is not configured in the campus path network.'
      };
    }

    const distances = new Map();
    const previous = new Map();
    const unvisited = new Set();

    nodes.forEach(node => {
      distances.set(node.id, Infinity);
      previous.set(node.id, null);
      unvisited.add(node.id);
    });

    distances.set(startNodeId, 0);

    while (unvisited.size > 0) {
      let currentId = null;
      let minDistance = Infinity;

      for (const id of unvisited) {
        const d = distances.get(id);
        if (d < minDistance) {
          minDistance = d;
          currentId = id;
        }
      }

      if (currentId === null || distances.get(currentId) === Infinity) {
        break; // Remaining nodes are unreachable
      }

      if (currentId === targetNodeId) {
        break; // Found target
      }

      unvisited.delete(currentId);

      const neighbors = adj.get(currentId) || [];
      for (const neighbor of neighbors) {
        if (!unvisited.has(neighbor.to)) continue;

        const alt = distances.get(currentId) + neighbor.weight;
        if (alt < distances.get(neighbor.to)) {
          distances.set(neighbor.to, alt);
          previous.set(neighbor.to, currentId);
        }
      }
    }

    // Check if target is reachable
    if (distances.get(targetNodeId) === Infinity) {
      return {
        success: false,
        message: 'No connected walking route exists between these locations. You can configure connecting paths in the Path Editor.'
      };
    }

    // Reconstruct path
    const pathIds = [];
    let curr = targetNodeId;
    while (curr) {
      pathIds.unshift(curr);
      curr = previous.get(curr);
    }

    const pathNodes = pathIds.map(id => nodeMap.get(id));
    const totalPixelDist = distances.get(targetNodeId);
    const distanceMeters = this.pixelsToMeters(totalPixelDist);
    const durationMinutes = this.metersToWalkingTime(distanceMeters);

    // Generate directional guidance steps
    const steps = [];
    for (let i = 0; i < pathNodes.length; i++) {
      const node = pathNodes[i];
      if (i === 0) {
        steps.push({
          type: 'start',
          text: `Start at ${node.label || node.id}`,
          distance: 0
        });
      } else {
        const prev = pathNodes[i - 1];
        const segDist = this.pixelsToMeters(this.getPixelDistance(prev, node));
        const isDestination = i === pathNodes.length - 1;
        steps.push({
          type: isDestination ? 'arrive' : 'walk',
          text: isDestination 
            ? `Arrive at destination: ${node.label || node.id}`
            : `Walk towards ${node.label || node.id}`,
          distance: segDist
        });
      }
    }

    return {
      success: true,
      pathNodes,
      coordinates: pathNodes.map(n => ({ x: n.x, y: n.y })),
      distanceMeters,
      durationMinutes,
      steps
    };
  }
};
