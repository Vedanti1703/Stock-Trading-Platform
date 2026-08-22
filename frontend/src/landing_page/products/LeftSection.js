import React from 'react';
import { Link } from 'react-router-dom';
function LeftSection({ imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore }) {//props
    return (
        <div className='container border-bottom'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src={imageURL}></img>
                </div>
                <div className='col-6 p-5 mt-4'>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className='row'>
                        <div className=''>
                            <a href={tryDemo}>Try demo  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                            <a href={learnMore} style={{marginLeft:"50px"}}>Learn more  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                        </div>
                        <div className='mt-4'>
                            <a href={googlePlay}><img src='/media/images/googlePlayBadge.svg'></img></a>
                            <a href={appStore}  style={{marginLeft:"50px"}}><img src='/media/images/appStoreBadge.svg'></img></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;