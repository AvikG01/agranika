import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Lumina Global mission hub", () => {
  render(<App />);
  const headingElement = screen.getByText(/Universal Digital Education for/i);
  expect(headingElement).toBeInTheDocument();
});
