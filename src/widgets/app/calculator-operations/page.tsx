'use client';

import { withToolData } from 'nitrostack/widgets';

/**
 * Widget Metadata (stored in widget-manifest.json)
 * 
 * This widget lists all available calculator operations.
 * 
 * Example includes all four operations: add, subtract, multiply, divide
 * 
 * Frontend developers: Edit widget-manifest.json to update examples
 */

interface Operation {
  name: string;
  symbol: string;
  description: string;
  example: string;
}

interface OperationsData {
  operations: Operation[];
}

function CalculatorOperations({ data }: { data: OperationsData }) {
  const getOperationColor = (name: string) => {
    const colors: Record<string, string> = {
      add: '#10b981',
      subtract: '#f59e0b',
      multiply: '#3b82f6',
      divide: '#8b5cf6'
    };
    return colors[name] || '#6b7280';
  };

  return (
    <div style={{
      padding: '24px',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      borderRadius: '16px',
      maxWidth: '500px'
    }}>
      <h3 style={{
        margin: '0 0 20px 0',
        fontSize: '24px',
        color: '#1f2937',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <span style={{ fontSize: '32px' }}>🔢</span>
        Calculator Operations
      </h3>

      <div style={{ display: 'grid', gap: '12px' }}>
        {data.operations.map((op) => (
          <div
            key={op.name}
            style={{
              background: 'white',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              borderLeft: `4px solid ${getOperationColor(op.name)}`
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '8px'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: getOperationColor(op.name),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>
                {op.symbol}
              </div>
              <div>
                <div style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: '#1f2937',
                  textTransform: 'capitalize'
                }}>
                  {op.name}
                </div>
                <div style={{
                  fontSize: '14px',
                  color: '#6b7280'
                }}>
                  {op.description}
                </div>
              </div>
            </div>
            <div style={{
              marginTop: '12px',
              padding: '8px 12px',
              background: '#f9fafb',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '14px',
              color: '#374151'
            }}>
              {op.example}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '16px',
        textAlign: 'center',
        fontSize: '12px',
        color: '#6b7280'
      }}>
        ✨ Use the 'calculate' tool to perform these operations
      </div>
    </div>
  );
}

export default withToolData(CalculatorOperations);

