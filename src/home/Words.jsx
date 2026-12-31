import React, { Fragment } from 'react';

// Splits a heading into words so each can rise into place.
const Words = ({ children }) => children.split(' ').map((w, i) => (
    <Fragment key={i}><span className="w"><span style={{ '--i': i }}>{w}</span></span>{' '}</Fragment>
));

export default Words;
