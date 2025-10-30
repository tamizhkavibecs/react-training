import React from 'react';

export default function CalculatorChild({ first, second, onResult }) {
    const handleAdd = () => {
        const sum = first + second;
        onResult(sum);
    };

    const handleMul = () => {
        const mul = first * second;
        onResult(mul);
    };
    const handleSub = () => {
        const sub = first - second;
        onResult(sub);
    };
    const handleDiv = () => {
        if (!second || isNaN(second) || second === 0) {
            alert('Please Enter the vaild Number')
            onResult('Undefined')
        }
        else {
            const div = first / second;
            onResult(div);
        }
    };
    return (
        <div className="row mt-3">
            <div className="col d-flex gap-3">
                <button className="btn btn-primary" onClick={handleAdd}>
                    Addition
                </button>
                <button className="btn btn-warning" onClick={handleSub}>
                    Subtraction
                </button>
                <button className="btn btn-secondary" onClick={handleMul}>
                    Multiplication
                </button>
                <button className="btn btn-success" onClick={handleDiv}>
                    Division
                </button>
            </div>
        </div>
    );
} 