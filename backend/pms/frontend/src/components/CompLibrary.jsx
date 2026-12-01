export const InputField = ({ type="text", hint, ...otherProps }) => {
    return (
        <input 
        { ...otherProps }
        type={type} 
        placeholder={hint}
        className="rounded border border-gray-200 bg-gray-100 w-full py-3 px-4 focus:outline-green-800"
        />
    )
}

export const ActionButton = ({state, text, ...otherProps }) => {
    return (
        <button
        {...otherProps}
        className="disabled:opacity-75 disabled:cursor-not-allowed my-5 cursor-pointer hover:shadow-lg bg-green-800 py-2 px-5 rounded text-white "
        disabled={state}
        >
            {state ? "Please, wait..." : text}
        </button>
    )
}