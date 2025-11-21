'use client';

import { withToolData } from 'nitrostack/widgets';

/**
 * Widget Metadata (stored in widget-manifest.json)
 * 
 * This widget displays calculation results with operation details.
 * 
 * Examples defined in manifest:
 * - Addition: 5 + 3 = 8
 * - Multiplication: 6 × 7 = 42
 * - Division: 20 ÷ 4 = 5
 * 
 * Frontend developers: Edit widget-manifest.json to update examples
 */

interface CalculatorData {
  operation: string;
  a: number;
  b: number;
  result: number;
  expression: string;
}

function CalculatorResult({ data }: { data: CalculatorData }) {
  const getOperationColor = (op: string) => {
    const colors: Record<string, string> = {
      add: '#10b981',
      subtract: '#f59e0b',
      multiply: '#3b82f6',
      divide: '#8b5cf6'
    };
    return colors[op] || '#6b7280';
  };

  const getOperationIcon = (op: string) => {
    const icons: Record<string, string> = {
      add: '➕',
      subtract: '➖',
      multiply: '✖️',
      divide: '➗'
    };
    return icons[op] || '🔢';
  };

  const color = getOperationColor(data.operation);

  return (
    <div style={{
      padding: '24px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '16px',
      color: 'white',
      maxWidth: '400px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '20px'
      }}>
        <span style={{ fontSize: '32px' }}>
          {getOperationIcon(data.operation)}
        </span>
        <div>
          <h3 style={{ margin: 0, fontSize: '18px', opacity: 0.9 }}>
            Calculator Result
          </h3>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', opacity: 0.7 }}>
            {data.operation.charAt(0).toUpperCase() + data.operation.slice(1)}
          </p>
        </div>
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.15)',
        borderRadius: '12px',
        padding: '20px',
        backdropFilter: 'blur(10px)',
        marginBottom: '16px'
      }}>
        <div style={{
          fontSize: '28px',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '12px',
          fontFamily: 'monospace'
        }}>
          {data.expression}
        </div>
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          fontSize: '14px',
          opacity: 0.9,
          marginTop: '16px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', opacity: 0.7 }}>First</div>
            <div style={{ fontWeight: 'bold', fontSize: '20px' }}>{data.a}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', opacity: 0.7 }}>Second</div>
            <div style={{ fontWeight: 'bold', fontSize: '20px' }}>{data.b}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '12px', opacity: 0.7 }}>Result</div>
            <div style={{ 
              fontWeight: 'bold', 
              fontSize: '24px',
              color: '#fbbf24'
            }}>
              {data.result}
            </div>
          </div>
        </div>
      </div>

      <div style={{
        fontSize: '12px',
        textAlign: 'center',
        opacity: 0.7
      }}>
        ✨ NitroStack Calculator
      </div>
    </div>
  );
}

export default withToolData(CalculatorResult);

