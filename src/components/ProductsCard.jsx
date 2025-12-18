import React from 'react'

const ProductsCard = (props) => {
    return (
        <>
            <div className='col-lg-3 col-md-4 col-sm-6 mb-4'>
                <div className='card h-100 shadow-sm'>
                    <img src={props.image} alt="" className='card-img-top' />
                    <div className='card-body d-flex flex-column'>
                        <span className='badge bg-secondary mb-2 align-self-start'>
                            {props.category}
                        </span>
                        <h6 className='card-title'>{props.name}</h6>
                    </div>
                    <div className='card-footer d-flex flex-column'>
                        <span style={{ fontSize: '12px' }}>{props.desc}</span>

                        {/* ปุ่มที่ตกแต่งแล้ว */}
                        <button
                            className="btn btn-primary mt-2 w-100 fw-bold"
                            onClick={() => alert(`คุณสั่งสินค้า: ${props.name}`)}
                        >
                            🛒 กดสั่งสินค้า - {props.desc || "ไม่มีรายละเอียด"}
                        </button>

                                                                                                                                                                                                                                                                                                                                                                                                                                                        
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductsCard
