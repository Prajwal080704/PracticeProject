import React from 'react'

function ListClick() {
    const company = ['wipro','ibm','capgemini'];
    const HandleClick = (company) => {
        alert(`you clicked on ${company}`);
    };
  return (
    <div>ListClick
        <ul>
            {company.map((company,index) => (
                <button key = {index} onClick ={() => HandleClick(company)}>
{company}
                </button>
            ))}
        </ul>
    </div>
  )
}

export default ListClick;