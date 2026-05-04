type Props={
    params:{id:string}
}

function ProductDetail({params}:Props){
    return (
        <div>{params.id}</div>
    )
}

export default ProductDetail