import { describe, it, expect, beforeEach } from 'vitest';
import useAuthStore, { DEMO_USERS } from '../store/useAuthStore';

describe('useAuthStore', () => {
  beforeEach(() => {
    // Reset state before each test
    useAuthStore.setState({ user: null, isAuthenticated: false });
  });

  it('should initialize with empty state', () => {
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.isAuthenticated).toBe(false);
  });

  it('should login user correctly', () => {
    const testUser = DEMO_USERS[0];
    useAuthStore.getState().login(testUser);

    const state = useAuthStore.getState();
    expect(state.user).toEqual(testUser);
    expect(state.isAuthenticated).toBe(true);
  });

  it('should logout user correctly', () => {
    const testUser = DEMO_USERS[0];
    useAuthStore.getState().login(testUser);
    useAuthStore.getState().logout();

    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.isAuthenticated).toBe(false);
  });
});
