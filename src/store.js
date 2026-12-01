import { createStore, applyMiddleware, compose } from 'redux';
import {thunk} from 'redux-thunk';
import { createHashHistory } from 'history';
import { createReduxHistoryContext } from 'redux-first-history';
import { persistStore } from 'redux-persist';
import createRootReducer from './store/reducers/rootReducer';

// Dùng hash history vì extension chạy từ chrome-extension://<id>/index.html,
// không có server để rewrite đường dẫn như /login, /signup.
export const browserHistory = createHashHistory();

const {
  createReduxHistory,
  routerMiddleware,
  routerReducer
} = createReduxHistoryContext({
  history: browserHistory,
  reduxTravelling: true,
  savePreviousLocations: true//=1
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  createRootReducer(routerReducer), // ✅ truyền đúng reducer
  composeEnhancers(applyMiddleware(routerMiddleware, thunk))
);

export const persistor = persistStore(store);
export const history = createReduxHistory(store); // ✅ phải gọi SAU createStore

export default store;









