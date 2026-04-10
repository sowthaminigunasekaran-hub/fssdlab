export var EVChargingSystem;
(function (EVChargingSystem) {
    class BasicSlot {
        id;
        vehicleNumber;
        chargingType;
        SlotMeta;
        constructor(id, vehicleNumber, chargingType, SlotMeta) {
            this.id = id;
            this.vehicleNumber = vehicleNumber;
            this.chargingType = chargingType;
            this.SlotMeta = SlotMeta;
        }
        getSummary() {
            return `id:${this.id} vehicleNumber:${this.vehicleNumber} chargingType:${this.chargingType} SlotMeta:${this.SlotMeta[0]}, ${this.SlotMeta[1]}`;
        }
    }
    EVChargingSystem.BasicSlot = BasicSlot;
    class FastChargingSlot extends BasicSlot {
        chargingSpeed;
        constructor(id, vehicleNumber, chargingType, SlotMeta, chargingSpeed) {
            super(id, vehicleNumber, chargingType, SlotMeta);
            this.chargingSpeed = chargingSpeed;
        }
        getSummary() {
            return `id:${this.id} vehicleNumber:${this.vehicleNumber} chargingType:${this.chargingType} SlotMeta:${this.SlotMeta[0]}, ${this.SlotMeta[1]} chargingSpeed:${this.chargingSpeed}`;
        }
    }
    EVChargingSystem.FastChargingSlot = FastChargingSlot;
})(EVChargingSystem || (EVChargingSystem = {}));
//# sourceMappingURL=ChargingModule.js.map