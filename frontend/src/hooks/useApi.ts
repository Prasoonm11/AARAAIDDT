import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useDriverStore, DriverProfile } from '../store/driverStore';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const BASE_URL = `${API_BASE}/api`;


// Fetch all driver profiles
export function useDrivers() {
  const setDrivers = useDriverStore((state) => state.setDrivers);
  
  return useQuery<DriverProfile[]>({
    queryKey: ['drivers'],
    queryFn: async () => {
      const response = await fetch(`${BASE_URL}/drivers`);
      if (!response.ok) throw new Error('Failed to fetch drivers');
      const data = await response.json();
      setDrivers(data);
      return data;
    }
  });
}

// Fetch historical telemetry driving analytics
export function useAnalytics() {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: async () => {
      const response = await fetch(`${BASE_URL}/analytics`);
      if (!response.ok) throw new Error('Failed to fetch analytics data');
      return response.json();
    }
  });
}


// Fetch maintenance predictions & metrics
export function useMaintenance() {
  return useQuery({
    queryKey: ['maintenance'],
    queryFn: async () => {
      const response = await fetch(`${BASE_URL}/maintenance`);
      if (!response.ok) throw new Error('Failed to fetch maintenance data');
      return response.json();
    },
    refetchInterval: 10000 // Poll maintenance health status every 10s
  });
}

// Fetch Explainable AI decisions
export function useXaiLogs() {
  return useQuery({
    queryKey: ['xai-logs'],
    queryFn: async () => {
      const response = await fetch(`${BASE_URL}/ai/xai`);
      if (!response.ok) throw new Error('Failed to fetch XAI logs');
      return response.json();
    }
  });
}

// Fetch System telemetry logs
export function useSystemLogs() {
  return useQuery({
    queryKey: ['system-logs'],
    queryFn: async () => {
      const response = await fetch(`${BASE_URL}/ai/logs`);
      if (!response.ok) throw new Error('Failed to fetch system logs');
      return response.json();
    },
    refetchInterval: 5000 // Poll logs every 5s
  });
}

// Mutate personalization settings
export function useUpdatePersonalization() {
  const queryClient = useQueryClient();
  const activeDriver = useDriverStore((state) => state.activeDriver);

  return useMutation({
    mutationFn: async (settings: Record<string, any>) => {
      if (!activeDriver) throw new Error('No active driver to update');
      const response = await fetch(`${BASE_URL}/drivers/${activeDriver.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (!response.ok) throw new Error('Failed to save settings');
      return response.json();
    },
    onSuccess: () => {
      // Re-fetch drivers list to synchronize local cache
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
    }
  });
}

// Send Voice Assistant Command
export function useVoiceAssistant() {
  const addVoiceMessage = useDriverStore((state) => state.addVoiceMessage);
  const activeDriver = useDriverStore((state) => state.activeDriver);

  return useMutation({
    mutationFn: async (command: string) => {
      const response = await fetch(`${BASE_URL}/ai/voice`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          command,
          driverId: activeDriver?.id || 'raj'
        })
      });
      if (!response.ok) throw new Error('Failed voice API connection');
      return response.json();
    },
    onSuccess: (data) => {
      addVoiceMessage({ role: 'assistant', text: data.response });
      
      // Perform matching simulation adaptations
      if (data.actions) {
        useDriverStore.setState((state) => {
          const sim = state.simulation;
          const updates: any = {};
          
          if (data.actions.ambientColor) updates.ambientColor = data.actions.ambientColor;
          if (data.actions.climate) {
            if (data.actions.climate.temp) updates.climateTemp = data.actions.climate.temp;
            if (data.actions.climate.fanSpeed) updates.climateFanSpeed = data.actions.climate.fanSpeed;
          }
          if (data.actions.music) updates.musicTrack = data.actions.music;

          
          if (data.actions.navigation) {
            updates.recommendedRoutes = sim.recommendedRoutes.map(r => 
              r.name.toLowerCase().includes(data.actions.navigation.toLowerCase())
                ? { ...r, selected: true } 
                : { ...r, selected: false }
            );
          }

          return {
            simulation: {
              ...sim,
              ...updates
            }
          };
        });
      }
    }
  });
}
