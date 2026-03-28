import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { isAuthenticated } from '../utils/auth';

// Pages
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Home from '../pages/Home';
import Resources from '../pages/Resources';
import Bookings from '../pages/Bookings';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Profile from '../pages/Profile';

import { pageAnimation } from '../utils/animations';

const PageWrapper = ({ children }) => (
    <motion.div
        initial="hidden"
        animate="visible"
        exit={{ opacity: 0, y: -20 }}
        variants={pageAnimation}
    >
        {children}
    </motion.div>
);

// USER PROTECTED
const ProtectedRoute = () => {
    return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
};

// ADMIN PROTECTED
const AdminProtectedRoute = () => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    return isAdmin ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

const AnimatedRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>

                {/* HOME */}
                <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />

                {/* USER AUTH */}
                <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
                <Route path="/signup" element={<PageWrapper><Signup /></PageWrapper>} />

              

                {/* USER ROUTES */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/resources" element={<PageWrapper><Resources /></PageWrapper>} />
                    <Route path="/bookings" element={<PageWrapper><Bookings /></PageWrapper>} />
                    <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
                    <Route path="/contact-us" element={<PageWrapper><Contact /></PageWrapper>} />
                    <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
                </Route>

                
                <Route path="*" element={<Navigate to="/" />} />

            </Routes>
        </AnimatePresence>
    );
};

export default AnimatedRoutes;