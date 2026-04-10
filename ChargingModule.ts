export namespace EVChargingSystem {

    export interface IChargingSlot {
        id: number;
        vehicleNumber: string;
        chargingType: string;
        SlotMeta: [string, string];
        getSummary(): string;
    }

    export class BasicSlot implements IChargingSlot {
        id: number;
        vehicleNumber: string;
        chargingType: string;
        SlotMeta: [string, string];

        constructor(
            id: number,
            vehicleNumber: string,
            chargingType: string,
            SlotMeta: [string, string]
        ) {
            this.id = id;
            this.vehicleNumber = vehicleNumber;
            this.chargingType = chargingType;
            this.SlotMeta = SlotMeta;
        }

        getSummary(): string {
            return `id:${this.id} vehicleNumber:${this.vehicleNumber} chargingType:${this.chargingType} SlotMeta:${this.SlotMeta[0]}, ${this.SlotMeta[1]}`;
        }
    }

    export class FastChargingSlot extends BasicSlot {

        chargingSpeed: string;

        constructor(
            id: number,
            vehicleNumber: string,
            chargingType: string,
            SlotMeta: [string, string],
            chargingSpeed: string
        ) {
            super(id, vehicleNumber, chargingType, SlotMeta);
            this.chargingSpeed = chargingSpeed;
        }

        override getSummary(): string {
            return `id:${this.id} vehicleNumber:${this.vehicleNumber} chargingType:${this.chargingType} SlotMeta:${this.SlotMeta[0]}, ${this.SlotMeta[1]} chargingSpeed:${this.chargingSpeed}`;
        }
    }
}