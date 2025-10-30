import './App.css';
// import BookList from './BookList'
// import CalculatorParent from './CalculatorParent';
// import Products from './Products';
// import Users from './Users';
// import UsersApi from './UsersApi';
// import { ProductProvider } from './ProductProvider';
// import ProductChild from './ProductChild';
// import ReactHookForm from './ReactHookForm';
// import ProductRegisterForm from './ProductRegisterForm';
// import { UserProvider } from './UserProvider';
// import UserTable from './UserTable';
import JsonServer from './JsonServer';
import JsonServerUser from './JsonServerUsers';

function App() {
    return (

        <>
            {/* <div>
                <CalculatorParent />
            </div> */}
            {/* <UsersApi /> */}
            {/* <Products /> */}
            {/* <UserProvider>
                <UserTable />
            </UserProvider>
            <ProductProvider>
                <ProductChild />
            </ProductProvider>
            <ReactHookForm />
            <ProductRegisterForm /> */}
            <JsonServer />
            <JsonServerUser />



        </>
    )
}

export default App;
