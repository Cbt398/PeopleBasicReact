import React from 'react';

class PersonRow extends React.Component {

    getClassName = person => {
        return person.age > 65 ? 'table-danger' : '';
    }

    getContent = () => {
        const { people } = this.props;
        if (!people.length) {
            return <h1>No people added yet!!!! Add more people!!!</h1>;
        }
        return (
            <table className="table table-hover table-striped mt-3">
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Age</th>
                    </tr>
                </thead>

            <tbody>
                {this.props.people.map(person => {
                    return (
                        <tr className={this.getClassName(person.age)}>
                            <td>{person.firstName}</td>
                            <td>{person.lastName}</td>
                            <td>{person.age}</td>
                        </tr>
                    )
                })}
                </tbody>
            </table>
        )
    }

    render() {
        return (
            <div>
                {this.getContent()}
            </div >
        )
    }
}


export default PersonRow;