import "./Search.css"

function Search({query, setQuery, lastSearchRef}) {
    return(
        <div id="search">
            <input 
                type="text" placeholder="Otsi nüüd midagi.." 
                value={query} onChange={(e) => {
                    const value = e.target.value
                    if (value.trim() !== "" && value.length > query.length) lastSearchRef.current = value
                    setQuery(value)
                }}
            />
        </div>
    )
}

export default Search;