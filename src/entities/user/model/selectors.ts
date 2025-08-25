export const selectUsers = (state: RootState) => state.user.users;
export const getAccountId = (state: RootState) => state.user.auth?.id;
export const getAccount = (state: RootState) => state.user.auth;
export const getFullAccountData = (state: RootState) => state.user.account;
export const getIsLoginLoading = (state: RootState) => state.user.isLoginLoading;
export const getLoginError = (state: RootState) => state.user.loginError;
