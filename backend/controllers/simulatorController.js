import { recordSimulation } from '../models/simulatorModel.js';
import { simulateCircuit } from '../../quantum-service/simulator/stateVector.js';
import { GATE_CATALOG } from '../../quantum-service/simulator/gates.js';

export async function runCircuit(req, res, next) {
  try {
    const { qubits = 1, shots = 1024, gates = [] } = req.body || {};
    const quantumUrl = process.env.QUANTUM_SERVICE_URL || 'http://localhost:4000';
    let simulation = null;

    try {
      const response = await fetch(`${quantumUrl}/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qubits, shots, gates })
      });
      if (response.ok) {
        simulation = await response.json();
      }
    } catch {
      // Fallback to direct quantum-service module if microservice port unavailable
    }

    if (!simulation) {
      simulation = simulateCircuit({ qubits, shots, gates });
    }

    await recordSimulation(req.user.uid, {
      qubits: simulation.qubits,
      shots: simulation.shots,
      gates,
      results: simulation.results
    });

    res.json({ simulation });
  } catch (err) {
    next(err);
  }
}

export function getGateCatalog(_req, res) {
  res.json({ gates: GATE_CATALOG });
}
