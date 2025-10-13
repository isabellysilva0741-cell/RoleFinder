export const TextField =({id,label,...props}) =>
{
    return(
        <fieldset className="flex flex-col space-y-2 mb-2">
            <label htmlFor={id}className="font-mediun">
            {label}
            </label>
            <input
            id = {id} className="py-2 px-4 w-full rounded-xl border caret-amber-100"{...props}/>

        </fieldset>
    )
}