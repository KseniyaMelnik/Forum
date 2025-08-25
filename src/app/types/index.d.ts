// eslint-disable-next-line @typescript-eslint/consistent-type-imports
declare type RootState = ReturnType<typeof import('@app/providers').store.getState>;
// eslint-disable-next-line @typescript-eslint/consistent-type-imports
declare type AppDispatch = typeof import('@app/providers').store.dispatch;
