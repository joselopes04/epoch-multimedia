import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <>
            <main className='p-5 bg-pink-800'>
              
                <div className="flex h-[86vh] bg-slate-900">
                    <div className="flex flex-col items-center justify-center flex-grow px-8 bg-center bg-cover gap-y-14 lg:flex-row lg:px-24" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/mainImage.jpg)` }}>

                        <div className="flex flex-col p-10 px-4 bg-black rounded-lg backdrop-blur-sm sm:backdrop-blur-md bg-opacity-40 lg:w-1/2">
                            <h1 className="text-left title">
                                Escola de condução Infante Restelo
                            </h1>
                            <h6 className="mt-4 text-lg font-semibold tracking-wide text-left text-white lg:text-2xl">
                                Possibilidade de tirar a carta de ligeiros em 80 dias
                            </h6>
                            <p className="mt-4 text-left subsubtitle">
                                Possibilidade de código online
                            </p>

                        </div>
                        <div className="lg:w-1/2 lg:mt-0">
                        </div>
                    </div>
                </div>

            </main >
        </>
    );
};
export default Home;