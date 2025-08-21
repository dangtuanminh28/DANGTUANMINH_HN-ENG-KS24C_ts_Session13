import { Component } from "react"

type StateType = {
    fullName: string
}

export default class Exercise01 extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props)
        this.state = {
            fullName: "Đặng Tuấn Minh",
        }
    }

    render() {
        return (
            <div>
                <h2>Họ và tên: {this.state.fullName}</h2>
            </div>
        )
    }
}