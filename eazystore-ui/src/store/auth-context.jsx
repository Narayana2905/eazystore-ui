// import {
//   createContext,
//   useContext,
//   useEffect,
//   useReducer,
//   useState,
// } from "react";

// export const AuthContext = createContext();

// export const useAuth = () => useContext(AuthContext);

// const LOGIN_SUCCESS = "LOGIN_SUCCESS";
// const LOGOUT = "LOGOUT";

// const authReducer = (prevState, action) => {
//   switch (action.type) {
//     case LOGIN_SUCCESS:
//       return {
//         ...prevState,
//         jwtToken: action.payload.jwtToken,
//         user: action.payload.user,
//         isAuthenticated: true,
//       };
//     case LOGOUT:
//       return {
//         ...prevState,
//         jwtToken: null,
//         user: null,
//         isAuthenticated: false,
//       };
//     default:
//       return prevState;
//   }
// };

// export const AuthProvider = ({ children }) => {
//   const initialAuthState = (() => {
//     try {
//       const jwtToken = localStorage.getItem("jwtToken");
//       const user = localStorage.getItem("user");
//       if (jwtToken && user) {
//         return {
//           jwtToken,
//           user: JSON.parse(user),
//           isAuthenticated: true,
//         };
//       }
//     } catch (error) {
//       console.error("Failed to load local storage: ", error);
//     }
//     return {
//       jwtToken: null,
//       user: null,
//       isAuthenticated: false,
//     };
//   })();

//   const [authState, dispatch] = useReducer(authReducer, initialAuthState);

//   useEffect(() => {
//     try {
//       if (authState.isAuthenticated) {
//         localStorage.setItem("jwtToken", authState.jwtToken);
//         localStorage.setItem("user", JSON.stringify(authState.user));
//       } else {
//         localStorage.removeItem("jwtToken");
//         localStorage.removeItem("user");
//       }
//     } catch (error) {
//       console.error("Faield to save to localStorage", error);
//     }
//   }, [authState]);
//   const loginSuccess = (jwtToken, user) => {
//     dispatch({ type: LOGIN_SUCCESS, payload: { jwtToken, user } });
//   };

//   const logout = () => {
//     dispatch({ type: LOGOUT });
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         loginSuccess,
//         logout,
//         user: authState.user,
//         jwtToken: authState.jwtToken,
//         isAuthenticated: authState.isAuthenticated,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };



import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
  useMemo,
} from "react";

export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

const LOGIN_SUCCESS = "LOGIN_SUCCESS";
const LOGOUT = "LOGOUT";

const getInitialAuthState = () => {
  try {
    const jwtToken = localStorage.getItem("jwtToken");
    const user = localStorage.getItem("user");

    if (jwtToken && user) {
      return {
        jwtToken,
        user: JSON.parse(user),
        isAuthenticated: true,
      };
    }
  } catch (error) {
    console.error("Failed to load authentication:", error);
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("user");
  }

  return {
    jwtToken: null,
    user: null,
    isAuthenticated: false,
  };
};

const authReducer = (state, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        jwtToken: action.payload.jwtToken,
        user: action.payload.user,
        isAuthenticated: true,
      };

    case LOGOUT:
      return {
        jwtToken: null,
        user: null,
        isAuthenticated: false,
      };

    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [authState, dispatch] = useReducer(
    authReducer,
    undefined,
    getInitialAuthState
  );

  useEffect(() => {
    try {
      if (authState.isAuthenticated) {
        localStorage.setItem("jwtToken", authState.jwtToken);
        localStorage.setItem("user", JSON.stringify(authState.user));
      } else {
        localStorage.removeItem("jwtToken");
        localStorage.removeItem("user");
      }
    } catch (error) {
      console.error("Failed to save authentication:", error);
    }
  }, [authState]);

  const loginSuccess = useCallback((jwtToken, user) => {
    dispatch({
      type: LOGIN_SUCCESS,
      payload: { jwtToken, user },
    });
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: LOGOUT });
  }, []);

  const value = useMemo(
    () => ({
      loginSuccess,
      logout,
      user: authState.user,
      jwtToken: authState.jwtToken,
      isAuthenticated: authState.isAuthenticated,
    }),
    [authState, loginSuccess, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
