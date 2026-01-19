import authReducer from "./reducer/authReducer";
import userReducer from "./reducer/userReducer";
import blogReducer from "./reducer/blogSlice";
import contactReducer from "./reducer/contactSlice";




const rootReducer = {
  auth: authReducer,
  user: userReducer,
  blogs: blogReducer,
  contacts: contactReducer,


};

export default rootReducer;


