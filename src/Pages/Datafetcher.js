import React, { useState, useEffect } from 'react';
function DataFetcher() {
  const [data, setData] = useState(null);



  useEffect(() => {
    // Fetch data on component mount
    fetch('/api/data')
      .then(response => response.json())
      .then(data => setData(data));
    // Cleanup on unmount
    return () => console.log('Cleanup');
  }, []); // Empty dependency array to run only on mount and unmount

  
  return <div>{data ? data : "Loading..."}</div>;
}
export default DataFetcher;