import React, { useState } from 'react';
import CalculatorChild from './CalculatorChild';

export default function CalculatorParent() {
    const [firstNumber, setFirstNumber] = useState('');
    const [secondNumber, setSecondNumber] = useState('');
    const [result, setResult] = useState(null);

    const handleResult = (calculatedResult) => {
        setResult(calculatedResult);
    };

    return (
        <div className="container mt-4">
            <h1>Calculator Application</h1>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label htmlFor="firstNumber">First Number:</label>
                    <input
                        type="number"
                        id="firstNumber"
                        className="form-control"
                        value={firstNumber}
                        onChange={(e) => setFirstNumber(e.target.value)}
                    />
                </div>
                <div className="col-md-6 mb-3">
                    <label htmlFor="secondNumber">Second Number:</label>
                    <input
                        type="number"
                        id="secondNumber"
                        className="form-control"
                        value={secondNumber}
                        onChange={(e) => setSecondNumber(e.target.value)}
                    />
                </div>
            </div>
            <CalculatorChild
                first={parseFloat(firstNumber)}
                second={parseFloat(secondNumber)}
                onResult={handleResult}
            />

            <div className="mt-4 mb-4">
                <h4>Result: {result !== null ? result : 'No result yet'}</h4>
            </div>
        </div>
    );
}