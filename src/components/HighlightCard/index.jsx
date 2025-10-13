export const HighlightCard = ({ title, img, description }) => {
    return (
        <div className="w-full max-w-xs bg-white p-5 max-h-fit rounded-2xl">
            <figure className="mb-4">
                <img src={img} alt="" />
            </figure>

            <article className="space-y-3">
                <h4 className="text-3xl font-bold">{title}</h4>
                
                <p className="text-justify">{description}</p>
            </article>
        </div>
    )
}