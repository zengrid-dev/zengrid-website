/** Keep late responses from an earlier run out of the current example. */
export function exampleOutput(host: HTMLElement) {
  const output = host.querySelector<HTMLElement>('[data-zg-output]')!;
  let generation = 0;

  return () => {
    const run = ++generation;
    output.hidden = true;
    output.textContent = '';
    return (message: string) => {
      if (run !== generation) return;
      output.textContent = message;
      output.hidden = false;
    };
  };
}
