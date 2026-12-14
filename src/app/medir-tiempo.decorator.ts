export function MedirTiempo() {
  return function (
    _target: Object,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const metodoOriginal = descriptor.value;

    descriptor.value = function (...args: any[]) {
      const inicio = performance.now();
      const resultado = metodoOriginal.apply(this, args);
      const fin = performance.now();
      const duracion = (fin - inicio).toFixed(3);

      console.log(`[MedirTiempo] ${propertyKey}() tardó ${duracion} ms`);
      return resultado;
    };

    return descriptor;
  };
}