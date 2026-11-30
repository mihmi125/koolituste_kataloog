import "./Search.css"

function Search({query, setQuery}) {
    return(
        <div id="search">
            <input 
                type="text" placeholder="Otsi nüüd midagi.." 
                value={query} onChange={ (e) => setQuery(e.target.value)}
            />
        </div>
    )
}

export default Search;