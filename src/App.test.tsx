import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from '@chat-app/src/App';

describe('Counter Component', () => {
  test('increments the count when the "Increase" button is clicked', async () => {
    // 1. Arrange
    render(<Counter />);
    const user = userEvent.setup();
    const increaseButton = screen.getByRole('button', { name: /increase/i });
    const countElement = screen.getByTestId('count-value');

    // 2. Act
    await user.click(increaseButton);

    // 3. Assert
    expect(countElement).toHaveTextContent('1');
  });
});
