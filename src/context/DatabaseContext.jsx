import React, { createContext, useState, useContext, useEffect } from 'react';

const DatabaseContext = createContext();

export const DatabaseProvider = ({ children }) => {
    const [databaseName, setDatabaseNameState] = useState(localStorage.getItem('databaseName'));

    const setDatabaseName = (name) => {
        if (name) {
            localStorage.setItem('databaseName', name);
        } else {
            localStorage.removeItem('databaseName');
        }
        setDatabaseNameState(name);
    };

    // Sync with localStorage on mount (in case it was changed elsewhere, though we try to control it via context)
    useEffect(() => {
        setDatabaseNameState(localStorage.getItem('databaseName'));
    }, []);

    return (
        <DatabaseContext.Provider value={{ databaseName, setDatabaseName }}>
            {children}
        </DatabaseContext.Provider>
    );
};

export const useDatabase = () => useContext(DatabaseContext);
