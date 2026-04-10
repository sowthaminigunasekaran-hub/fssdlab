export declare namespace EVChargingSystem {
    interface IChargingSlot {
        id: number;
        vehicleNumber: string;
        chargingType: string;
        SlotMeta: [string, string];
        getSummary(): string;
    }
    class BasicSlot implements IChargingSlot {
        id: number;
        vehicleNumber: string;
        chargingType: string;
        SlotMeta: [string, string];
        constructor(id: number, vehicleNumber: string, chargingType: string, SlotMeta: [string, string]);
        getSummary(): string;
    }
    class FastChargingSlot extends BasicSlot {
        chargingSpeed: string;
        constructor(id: number, vehicleNumber: string, chargingType: string, SlotMeta: [string, string], chargingSpeed: string);
        getSummary(): string;
    }
}
//# sourceMappingURL=ChargingModule.d.ts.map