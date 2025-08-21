import { Component } from "react"

type StateType = {
    companyName: string
}

export default class Exercise09 extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props)
        this.state = {
            companyName: "Rikkei Academy",
        }
    }

    handleChange = () => {
        this.setState({
            companyName: "Rikkei Soft",
        })
    }

    render() {
        return (
            <div>
                <h2>Tên công ty: {this.state.companyName}</h2>
                <button onClick={this.handleChange}>Change</button>
            </div>
        )
    }
}