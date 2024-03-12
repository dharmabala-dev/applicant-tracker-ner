/* eslint-disable import/no-named-as-default */
import React, { useEffect, useState } from 'react';
// import PropTypes from 'prop-types';
import { Routes, Route } from 'react-router-dom';
import routes from './constants/routes.json';
import Home from './containers/Home';
import About from './containers/About';
import Contact from './containers/Contact';
import NotFound from './containers/pageNotFound';
import SearchResult from './containers/search_result';
import Template from './containers/template';
import Login from './containers/login';
import {
    AuthenticatedTemplate,
    UnauthenticatedTemplate,
    useMsal,
} from "@azure/msal-react";

function AppRouter() {

    const { instance } = useMsal();
    const [active, setactive] = useState(false);

    let activeAccount;

    if (instance) {
        activeAccount = instance.getActiveAccount();
    }

    const AuthCheck = () => {
        if (activeAccount) {
            setactive(true)
        }
        setactive(false)
    }
    useEffect(() => {
        AuthCheck()
    }, [activeAccount]);
    return (
        active ? (<Routes>
            <Route exact path={routes?.HOME} element={
                <Template screen={<Home />} title={`Welcome Back`} />
            } />
            <Route exact path={routes?.ABOUT} element={
                <Template screen={<About />} title={`About`} />
            } />
            <Route exact path={routes?.CONTACT} element={
                <Template screen={<Contact />} title={`Contact`} />
            } />
            <Route exact path={routes?.SEARCHRESULT} element={
                <Template screen={<SearchResult />} title={`Search Result`} />
            } />
            <Route exact path={routes?.LOGIN} element={
                <Login />
            } />
            <Route path="*" element={<NotFound />} />
        </Routes>) : (
            <Routes>
                <Route exact path={routes?.LOGIN} element={
                    <Login />
                } />
                <Route path="*" element={<Login />} />
            </Routes>
        )
    )
}

AppRouter.propTypes = {};

export default AppRouter;
