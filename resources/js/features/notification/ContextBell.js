import { createContext } from 'react';

// Di file sendiri agar topBar <-> NotificationOverlay tidak saling import (circular).
export const ContextBell = createContext(null);
