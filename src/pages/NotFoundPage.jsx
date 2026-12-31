import React from 'react';
import { Link } from 'react-router-dom';
import Page from '../site/Page';
import Pixels from '../site/Pixels';

const art = 'b..b..ooo..b..b/b..b.o...o.b..b/b..b.o...o.b..b/bbbb.o...o.bbbb/...b.o...o....b/...b.o...o....b/...b..ooo.....b';

const NotFoundPage = () => (
    <Page className="p-lost">
        <div className="h-wrap" data-r>
            <Pixels art={art} />
            <div>
                <p className="h-badge">404 Error</p>
                <h1><span className="p-sr">404</span></h1>
                <h2>Page Not Found</h2>
                <p>The page you are looking for does not exist or may have moved. Use the links below to explore FutureSoft India.</p>
                <div className="p-lost-links"><Link to="/" className="h-btn">Back to Home</Link><Link to="/services" className="p-link">Our Services</Link><Link to="/contact" className="p-link">Contact Us</Link></div>
            </div>
        </div>
    </Page>
);

export default NotFoundPage;
