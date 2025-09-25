import React, { useState, useLayoutEffect, useContext } from 'react';
import { User, Lock, Phone, Mail, LogIn, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AuthInputField from '../../../common/AuthInputField';
import AuthButton from '../../../common/AuthButton';
import { login } from '../../../service/AuthService';
import { ALL_LINKS } from '../../../constant/routes';
import AuthContext from '../../../context/AuthContext';
import AuthSpinner from '../../../common/AuthSpinner';
const Auth = () => {
    const [activeTab, setActiveTab] = useState('login');
    const [loading, setLoading] = useState(false);
    const [showText, setShowText] = useState(false);
    const navigate = useNavigate();
    const authCtx = useContext(AuthContext);
    const [loginData, setLoginData] = useState({
        username: '',
        password: ''
    });
    const [registerData, setRegisterData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: ''
    });

    useLayoutEffect(() => {
        if (authCtx?.isLoggedIn) {
            if ((JSON.parse(localStorage.getItem("expire_In"))) < Date.now()) {
                navigate(ALL_LINKS.AUTHPAGE.pageLink);
                localStorage.clear()
            } else {
                navigate(ALL_LINKS.DASHBOARDPAGE.pageLink);
            }
        } else {
            navigate(ALL_LINKS.AUTHPAGE.pageLink);
            localStorage.clear()
        }
    }, [authCtx?.isLoggedIn, navigate]);

    const handleLoginChange = (field, value) => {
        setLoginData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleRegisterChange = (field, value) => {
        setRegisterData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const payload = {
            org_email: loginData.username,
            org_pass: loginData.password
        }
        try {
            const response = await login(payload);
            const { id_token, user_metadata: { org_id, org_uuid, coach_uuid }, expires_in } = response?.data?.data;
            authCtx?.login(id_token, org_id, org_uuid, coach_uuid, loginData.username, 'coach', expires_in);
            navigate(ALL_LINKS.DASHBOARDPAGE.pageLink);
        } catch (err) {
            console.log(err);
        }
        finally {
            setLoading(false);
        }
    };

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        console.log('Registration attempt:', registerData);
        alert('Registration form submitted! Check console for details.');
    };

    return (
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-8">
                {/* Welcome Title */}
                <h1 className="text-2xl font-semibold text-gray-800 text-center mb-8">
                    Welcome to Coach Platform
                </h1>

                {/* Tabs */}
                <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
                    <button
                        onClick={() => setActiveTab('login')}
                        className={`flex-1 py-3 px-4 text-sm font-medium rounded-md cursor-pointer transition-all duration-200 ${activeTab === 'login'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                            }`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setActiveTab('register')}
                        className={`flex-1 cursor-pointer py-3 px-4 text-sm font-medium rounded-md transition-all duration-200 ${activeTab === 'register'
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                            }`}
                    >
                        Register
                    </button>
                </div>

                {/* Login Form */}
                
                {activeTab === 'login' && (
                    <form onSubmit={handleLoginSubmit} className="space-y-6">

                        <AuthInputField
                            label="Phone Number or Username"
                            name="username"
                            value={loginData.username}
                            onChange={handleLoginChange}
                            placeholder="Enter phone number or username"
                            icon={User}
                            required
                        />
                        <AuthInputField
                            label="Password"
                            name="password"
                            value={loginData.password}
                            onChange={handleLoginChange}
                            isPasswordField
                            placeholder="Enter password"
                            isShowPassword={showText}
                            setShowPassword={setShowText}
                            type={showText ? 'text' : 'password'}
                            icon={Lock}
                            required
                        />
                        <AuthButton
                            label="Login"
                            isLoading={loading}
                            onClick={handleLoginSubmit}
                            icon={LogIn} />

                        <p className="text-sm text-gray-500 text-right mt-1">
                            <a href="/forgot-password" className="text-blue-600 hover:underline">
                                Forgot your password?
                            </a>
                        </p>
                        </form>
                )}


                {/* Register Form */}
                {activeTab === 'register' && (
                    <div className="space-y-6">
                        <AuthInputField
                            label="Full Name"
                            name="fullName"
                            value={registerData.fullName}
                            onChange={handleRegisterChange}
                            placeholder="Enter your full name"
                            icon={User}
                            required
                        />
                        <AuthInputField
                            label="Email"
                            name="email"
                            value={registerData.email}
                            onChange={handleRegisterChange}
                            placeholder="Enter your email"
                            icon={Mail}
                            required
                        />
                        <AuthInputField
                            label="Phone Number"
                            name="phone"
                            value={registerData.phone}
                            onChange={handleRegisterChange}
                            placeholder="Enter your phone number"
                            icon={Phone}
                            required
                        />
                        <AuthInputField
                            label="Password"
                            name="password"
                            value={registerData.password}
                            onChange={handleRegisterChange}
                            placeholder="Choose a password"
                            type="password"
                            icon={Lock}
                            required
                        />
                        <AuthButton
                            label="Create Account"
                            onClick={handleRegisterSubmit}
                            icon={UserPlus} />
                    </div>
                )}
            </div>
        </div>
    );
}

export default Auth