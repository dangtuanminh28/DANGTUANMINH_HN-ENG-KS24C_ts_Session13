import { Component } from "react"

type StateType = {
    id: number
    fullName: string
    birthDay: string
    address: string
}

export default class Exercise02 extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props)
        this.state = {
            id: 1,
            fullName: "Nguyễn Văn Sơn",
            birthDay: "20/12/2023",
            address: "Thanh Xuân, Hà Nội",
        }
    }

    render() {
        return (
            <div>
                <h2>Thông tin cá nhân</h2>
                <p>id: {this.state.id}</p>
                <p>Tên: {this.state.fullName}</p>
                <p>Ngày sinh: {this.state.birthDay}</p>
                <p>Địa chỉ: {this.state.address}</p>
            </div>
        )
    }
}