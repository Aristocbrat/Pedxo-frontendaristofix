import React , {useEffect,useState} from 'react'

function DateComponent() {
    const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <><p>© {year} Pedxo.  All rights reserved.</p></>
}

export default DateComponent
