import React from 'react';
import PropTypes from 'prop-types';

function Message({ text }) {
  return (
    <div>
      {text}
    </div>
  );
}

Message.defaultProps = {
  text: 'Domyślny komunikat',
};

Message.propTypes = {
  text: PropTypes.string.isRequired,
};

export default Message;
