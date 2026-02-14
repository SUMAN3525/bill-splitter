import React, { createContext, useReducer, useContext } from 'react';
import api from '../api/axios';

const GroupContext = createContext();

const initialState = {
    groups: [],
    currentGroup: null,
    expenses: [],
    settlement: [],
    loading: false,
    error: null,
};

const groupReducer = (state, action) => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, loading: true, error: null };
        case 'SET_GROUPS':
            return { ...state, groups: action.payload, loading: false };
        case 'SET_CURRENT_GROUP':
            return { ...state, currentGroup: action.payload, loading: false };
        case 'ADD_GROUP':
            return { ...state, groups: [...state.groups, action.payload], loading: false };
        case 'SET_EXPENSES':
            return { ...state, expenses: action.payload, loading: false };
        case 'ADD_EXPENSE':
            return { ...state, expenses: [...state.expenses, action.payload], loading: false };
        case 'SET_SETTLEMENT':
            return { ...state, settlement: action.payload, loading: false };
        case 'SET_ERROR':
            return { ...state, error: action.payload, loading: false };
        default:
            return state;
    }
};

export const GroupProvider = ({ children }) => {
    const [state, dispatch] = useReducer(groupReducer, initialState);

    const fetchGroups = async () => {
        dispatch({ type: 'SET_LOADING' });
        try {
            const res = await api.get('/groups');
            dispatch({ type: 'SET_GROUPS', payload: res.data });
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
        }
    };

    const createGroup = async (groupData) => {
        dispatch({ type: 'SET_LOADING' });
        try {
            const res = await api.post('/groups', groupData);
            dispatch({ type: 'ADD_GROUP', payload: res.data });
            return res.data;
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
        }
    };

    const fetchGroup = async (id) => {
        dispatch({ type: 'SET_LOADING' });
        try {
            const res = await api.get(`/groups/${id}`);
            dispatch({ type: 'SET_CURRENT_GROUP', payload: res.data });
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
        }
    };

    const addMember = async (groupId, memberData) => {
        try {
            const res = await api.post(`/groups/${groupId}/members`, memberData);
            // Update current group members
            if (state.currentGroup && state.currentGroup._id === groupId) {
                 const updatedGroup = { 
                     ...state.currentGroup, 
                     members: [...state.currentGroup.members, res.data] 
                 };
                 dispatch({ type: 'SET_CURRENT_GROUP', payload: updatedGroup });
            }
        } catch (error) {
            console.error(error);
             dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
        }
    };

    const fetchExpenses = async (groupId) => {
        dispatch({ type: 'SET_LOADING' });
        try {
            const res = await api.get(`/expenses/group/${groupId}`);
            dispatch({ type: 'SET_EXPENSES', payload: res.data });
        } catch (error) {
             dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
        }
    };

    const addExpense = async (expenseData) => {
        dispatch({ type: 'SET_LOADING' });
        try {
            const res = await api.post('/expenses', expenseData);
            dispatch({ type: 'ADD_EXPENSE', payload: res.data });
            // Should probably refresh expenses to get populated data clearly or handle in reducer
            // For now, if payload isn't populated, we might need to fetch again or structure backend to return populated
            // Backend returns plain created object usually. 
            // Let's just refetch expenses to be safe and simple
            await fetchExpenses(expenseData.groupId);
        } catch (error) {
             dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
        }
    };

    const fetchSettlement = async (groupId) => {
        dispatch({ type: 'SET_LOADING' });
        try {
            const res = await api.get(`/settlements/${groupId}`);
            dispatch({ type: 'SET_SETTLEMENT', payload: res.data });
        } catch (error) {
             dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message || error.message });
        }
    };

    return (
        <GroupContext.Provider value={{
            ...state,
            fetchGroups,
            createGroup,
            fetchGroup,
            addMember,
            fetchExpenses,
            addExpense,
            fetchSettlement,
        }}>
            {children}
        </GroupContext.Provider>
    );
};

export const useGroup = () => useContext(GroupContext);
