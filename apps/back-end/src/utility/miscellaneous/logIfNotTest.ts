import loadEnvironment from "src/utility/env/loadEnvironment";

function logIfNotTest(message: string): void {
  const ENV = loadEnvironment();

  if (ENV !== "test") {
    console.info(message);
  }
}

export default logIfNotTest;
