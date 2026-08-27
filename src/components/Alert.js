import React from 'react';

export default function Alert(props) {
  const capitalize = (word) => {
    const lowerr = word.toLowerCase();
    return lowerr.charAt(0).toUpperCase() + lowerr.slice(1);
  };

  return (
    <div className="alert-premium-container">
      {props.alert && (
        <div className={`alert-premium ${props.alert.type === 'success' ? 'success' : ''}`} role="alert">
          <span className="fs-5">{props.alert.type === 'success' ? '✨' : 'ℹ️'}</span>
          <div>
            <strong>{capitalize(props.alert.type)}</strong>: {props.alert.msg}
          </div>
        </div>
      )}
    </div>
  );
}
