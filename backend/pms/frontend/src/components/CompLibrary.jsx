export const InputField = ({ type="text", hint, ...otherProps }) => {
    return (
        <input 
        { ...otherProps }
        type={type} 
        placeholder={hint}
        className="rounded border border-gray-200 bg-gray-100 w-full py-3 px-4 focus:outline-teal-800"
        />
    )
}


export const SelectField = ({ hint, options = [], ...otherProps }) => {
    return (
        <select
            {...otherProps}
            placeholder = {hint}
        className="rounded border border-gray-200 bg-gray-100 w-full py-3 px-4 focus:outline-teal-800"
            
        >
            { options.length == 0 && <option disabled>No options provided yet</option> }
            {options.map((opt, i) => {
                return (
                    <option key={i} value={opt.id}>{opt.text}</option>
                )
            })}
            </select>
    );
};

export const ActionButton = ({state, text, ...otherProps }) => {
    return (
        <button
        {...otherProps}
        className="disabled:opacity-75 disabled:cursor-not-allowed my-5 cursor-pointer hover:shadow-lg bg-teal-800 py-2 px-5 rounded text-white "
        disabled={state}
        >
            {state ? "Please wait..." : text}
        </button>
    )
}

export const Divider = () => {
    return (
        <div className='h-[1px] bg-gray-300' />
    )
}