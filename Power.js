import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';

function Power({ initialX, initialY }) {
  const [x, setX] = useState(initialX);
  const [y, setY] = useState(initialY);

  const result = useMemo(() => {
    // Преобразуем к числу и вычисляем степень
    const nx = Number(x);
    const ny = Number(y);
    if (Number.isNaN(nx) || Number.isNaN(ny)) return 'Invalid input';
    return Math.pow(nx, ny);
  }, [x, y]);

  return (
    <div>
      <label>
        x:{' '}
        <input
          type="number"
          value={x}
          onChange={e => setX(e.target.value)}
        />
      </label>
      {' '}
      <label>
        y:{' '}
        <input
          type="number"
          value={y}
          onChange={e => setY(e.target.value)}
        />
      </label>
      <div>
        <strong>Result:</strong> {result}
      </div>
    </div>
  );
}

Power.defaultProps = {
  initialX: 2,
  initialY: 3,
};

Power.propTypes = {
  initialX: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  initialY: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

export default Power;
