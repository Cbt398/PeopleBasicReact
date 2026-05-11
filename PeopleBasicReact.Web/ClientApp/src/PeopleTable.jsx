import React from 'react';
import PersonForm from './PersonForm';
import PersonRow from './PersonRow';


class PeopleTable extends React.Component {

    state = {
        firstName: '',
        lastName: '',
        age: '',
        people: []
    }

    onFirstNameChange = (e) => {
        this.setState({ firstName: e.target.value });
    }

    onLastNameChange = (e) => {
        this.setState({ lastName: e.target.value });
    }

    onAgeChange = (e) => {
        this.setState({ age: e.target.value });
    }


    onClearClick = () => {
        this.setState({ people: [], });
    }

    onAddClick = () => {
        const copy = [...this.state.people];
        copy.push({
            firstName: this.state.firstName,
            lastName: this.state.lastName,
            age: this.state.age
        });
        this.setState({ people: copy, firstName: '', lastName: '', age: '' });
    }

    render() {
        return (
            <>
                <PersonForm

                    firstName={this.state.firstName}
                    lastName={this.state.lastName}
                    age={this.state.age}

                    onFirstNameChange={this.onFirstNameChange}
                    onLastNameChange={this.onLastNameChange}
                    onAgeChange={this.onAgeChange}
                    onAddClick={this.onAddClick}
                    onClearClick={this.onClearClick}
                />    
                
                <PersonRow people={this.state.people} />

            </>)
    }
}

export default PeopleTable;






