import { EVChargingSystem } from "./ChargingModule.js";

const a1 = new EVChargingSystem.BasicSlot(10, "TN07AB1234", "EV", ["2026-04-01", "Chennai"]);
const a2 = new EVChargingSystem.BasicSlot(11, "TN08UB1234", "EV", ["2026-04-01", "Chennai"]);
const a3 = new EVChargingSystem.FastChargingSlot(30, "TN09ER2345", "EV", ["2024-09-07", "Coimbatore"], "Fast");

const arr: EVChargingSystem.IChargingSlot[] = [a1, a2, a3];

function calculateTotalSlots(arr: EVChargingSystem.IChargingSlot[]): number {
    console.log("Total slots:", arr.length);
    return arr.length;
}

calculateTotalSlots(arr);

arr.forEach(slot => {
    console.log(slot.getSummary());
});