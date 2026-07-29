import { useEffect, useRef, useState } from 'react';
import { env } from '../config/env';
import useLogStore from '../store/useLogStore';
import useEmployeeStore from '../store/useEmployeeStore';

interface WebSocketMessage {
  event: string;
  employee_id?: number | string;
  confidence?: number;
  camera?: string;
  timestamp?: string;
  [key: string]: any;
}

export function useWebSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>();

  const addLog = useLogStore((s) => s.addLog);
  const updateEmployee = useEmployeeStore((s) => s.updateEmployee);
  const employees = useEmployeeStore((s) => s.employees);

  useEffect(() => {
    function connect() {
      // Create WebSocket connection
      // For Vite proxy or direct backend, we use the env WS_URL
      // The backend router is /api/detection/ws, so we construct the URL
      const wsUrl = `${env.WS_URL.replace('/ws', '')}/api/detection/ws`;
      
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('WebSocket Connected');
        setIsConnected(true);
        if (reconnectTimeoutRef.current) {
          clearTimeout(reconnectTimeoutRef.current);
        }
      };

      ws.onmessage = (event) => {
        try {
          const data: WebSocketMessage = JSON.parse(event.data);
          
          if (data.event === 'detection' && data.employee_id) {
            const empIdStr = String(data.employee_id);
            const employee = employees.find(e => e.id === empIdStr);
            
            if (employee) {
              // Update employee location and status
              updateEmployee(empIdStr, {
                currentCameraLocation: data.camera || 'Unknown',
                lastSeenTime: data.timestamp || new Date().toISOString(),
              });

              // Add to logs
              addLog({
                id: `log-${Date.now()}`,
                employeeId: empIdStr,
                employeeName: employee.name,
                timestamp: data.timestamp || new Date().toISOString(),
                eventType: 'RE_IDENTIFIED',
                newState: employee.currentStatus,
                cameraName: data.camera || 'Unknown',
                confidenceScore: data.confidence || 0.99,
                details: 'Yuz tanildi (WebSocket)'
              });
            }
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.onclose = () => {
        console.log('WebSocket Disconnected');
        setIsConnected(false);
        // Try to reconnect every 3 seconds
        reconnectTimeoutRef.current = setTimeout(connect, 3000);
      };

      ws.onerror = (err) => {
        console.error('WebSocket Error:', err);
        ws.close();
      };
    }

    connect();

    return () => {
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [addLog, updateEmployee, employees]);

  return { isConnected };
}
