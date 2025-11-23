interface Reporter {
  send(error: Error): void;
}

export default Reporter;
