import events from "events";
const eventEmitter = new events.EventEmitter();

// ✅ Generic Observer cho type an toàn
export interface Observer<K extends string = string, P = unknown> {
  on: (key: K, func: (key: K, payload: P) => void) => void;
  emit: (key: K, payload: P) => void;
  removeListener: (key: K, func: (key: K, payload: P) => void) => void;
}

class ObserverService<K extends string = string, P = unknown> implements Observer<K, P> {
  on(key: K, func: (key: K, payload: P) => void) {
    eventEmitter.on(key, func);
  }

  emit(key: K, payload: P) {
    eventEmitter.emit(key, payload);
  }

  removeListener(key: K, func: (key: K, payload: P) => void) {
    eventEmitter.removeListener(key, func);
  }
}

// ✅ Instance global
const Observer = new ObserverService();
Object.freeze(Observer);

export default Observer;
