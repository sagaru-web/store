import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ItemsProvider } from './contexts/ItemsContext';
import { CartProvider, useCart } from './contexts/CartContext';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import Storefront from './components/Storefront';
import ItemDetail from './components/ItemDetail';
import CartModal from './components/CartModal';
import { GlossaryItem } from './types';
import { Bars3Icon } from './components/icons/Bars3Icon';
import { ShoppingCartIcon } from './components/icons/ShoppingCartIcon';
import { XMarkIcon } from './components/icons/XMarkIcon';

type Page = 'store' | 'admin' | 'detail' | 'login';

const AppContent: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();
  const { cartItemCount, openCart } = useCart();
  
  const [currentPage, setCurrentPage] = useState<Page>('store');
  const [selectedItem, setSelectedItem] = useState<GlossaryItem | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    handleNavigate('store');
  };

  const handleLoginSuccess = () => {
    handleNavigate('admin');
  };

  const handleViewDetails = (item: GlossaryItem) => {
    setSelectedItem(item);
    setCurrentPage('detail');
  };
  
  const handleBackToStore = () => {
    setSelectedItem(null);
    setCurrentPage('store');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'login':
      case 'admin':
        return isLoggedIn ? <AdminDashboard /> : <Login onLoginSuccess={handleLoginSuccess} />;
      case 'detail':
        return selectedItem ? <ItemDetail item={selectedItem} onBack={handleBackToStore} /> : <Storefront onViewDetails={handleViewDetails} />;
      case 'store':
      default:
        return <Storefront onViewDetails={handleViewDetails} />;
    }
  };
  
  const NavButton: React.FC<{onClick: () => void; children: React.ReactNode; isActive?: boolean}> = ({onClick, children, isActive}) => (
    <button onClick={onClick} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>
        {children}
    </button>
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-gray-800 text-white shadow-md sticky top-0 z-20">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-4">
                <button className="md:hidden p-2 text-gray-300 hover:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                   {isMobileMenuOpen ? <XMarkIcon className="w-6 h-6"/> : <Bars3Icon className="w-6 h-6"/>}
                </button>
                <h1 className="text-xl font-bold">GroceryGloss</h1>
                <div className="hidden md:flex items-center space-x-2">
                    <NavButton onClick={() => handleNavigate('store')} isActive={currentPage === 'store' || currentPage === 'detail'}>
                        Store
                    </NavButton>
                    {isLoggedIn ? (
                         <NavButton onClick={() => handleNavigate('admin')} isActive={currentPage === 'admin'}>Admin</NavButton>
                    ) : (
                        <NavButton onClick={() => handleNavigate('login')} isActive={currentPage === 'login'}>Admin Login</NavButton>
                    )}
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <button onClick={openCart} className="relative p-2 rounded-full text-gray-300 hover:bg-gray-700 hover:text-white">
                    <ShoppingCartIcon className="w-6 h-6" />
                    {cartItemCount > 0 && (
                        <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                            {cartItemCount}
                        </span>
                    )}
                </button>
                 {isLoggedIn && <button onClick={handleLogout} className="hidden md:block px-4 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white">Logout</button>}
            </div>
        </nav>
      </header>
      
       {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-gray-900 bg-opacity-90 z-10" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="bg-gray-800 w-64 h-full p-4 space-y-4" onClick={e => e.stopPropagation()}>
                <h2 className="text-white text-lg font-bold">Menu</h2>
                <ul className="space-y-2">
                    <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('store'); }} className="block py-2 px-3 rounded-md text-gray-300 hover:bg-gray-700 hover:text-white">Store</a></li>
                     {isLoggedIn ? (
                        <>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('admin'); }} className="block py-2 px-3 rounded-md text-gray-300 hover:bg-gray-700 hover:text-white">Admin</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }} className="block py-2 px-3 rounded-md text-gray-300 hover:bg-gray-700 hover:text-white">Logout</a></li>
                        </>
                    ) : (
                        <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('login'); }} className="block py-2 px-3 rounded-md text-gray-300 hover:bg-gray-700 hover:text-white">Admin Login</a></li>
                    )}
                </ul>
            </div>
        </div>
      )}

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
      <CartModal />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ItemsProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ItemsProvider>
    </AuthProvider>
  );
};

export default App;
