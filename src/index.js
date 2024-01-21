import React from 'react';
import Paper from '@material-ui/core/Paper';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';

function RouteredTab({ children }) {
    return <>{children}</>;
}

function RouteredTabs({ children }) {
    const location = useLocation();
    const navigate = useNavigate();

    React.useEffect(() => {
      if (location.pathname === '/') {
        const child = children[0];
        if (child) navigate(child.props.path);
      }
    }, [location.pathname]);

    return (
        <React.Fragment>
            <Paper style={{ flexGrow: 1 }}>
                <Tabs value={location.pathname} indicatorColor="primary" textColor="primary" centered>
                    {React.Children.map(children, (child) => (
                        <Tab
                            label={child.props.path.substring(1)}
                            value={child.props.path}
                            component={Link}
                            to={child.props.path}
                        />
                    ))}
                </Tabs>
            </Paper>
            <Routes>
                {React.Children.map(children, (child) => (
                    <Route path={child.props.path} element={child} />
                ))}
            </Routes>
        </React.Fragment>
    );
}

function RouterContainer(props) {
    return (
        <Router>
            <RouteredTabs {...props} />
        </Router>
    );
}

export { RouterContainer as RouteredTabs, RouteredTab };
export default null;