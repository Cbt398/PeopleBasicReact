import React from "react";

class PersonForm extends React.Component {

    render() {

        return (


            <div className="row bg-light p-4 rounded mb-3">
                <div className="col-md-3">
                    <input type="text" onChange={this.props.onFirstNameChange} placeholder="First Name" className="form-control" value={this.props.firstName } />
                </div>
                <div className="col-md-3">
                    <input type="text" onChange={this.props.onLastNameChange} placeholder="Last Name" className="form-control" value={this.props.lastName } />
                </div>
                <div className="col-md-3">
                    <input type="text" onChange={this.props.onAgeChange} placeholder="Age" className="form-control" value={this.props.age } />
                </div>
                <div className="col-md-1">
                    <button onClick={this.props.onAddClick} className="btn btn-primary">Add</button>
                </div>
                <div className="col-md-2">
                    <button onClick={this.props.onClearClick} className="btn btn-warning ml-3">Clear All</button>
                </div>
            </div>

        )
    }
}

export default PersonForm;