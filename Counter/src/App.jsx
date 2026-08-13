import React, { Component } from "react";

class App extends Component {
  state = {
    count: 0,
    light: false,
  };

  increase = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  decrease = () => {
    this.setState({
      count: this.state.count - 1,
    });
  };

  reset = () => {
    this.setState({
      count: 0,
    });
  };

  toggleLight = () => {
    this.setState({
      light: !this.state.light,
    });
  };

  render() {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">

        <div className="bg-white w-96 p-10 rounded-2xl shadow-lg text-center">

          <h1 className="text-3xl font-bold mb-6">
            Counter
          </h1>

          <h2 className="text-4xl font-bold mb-6">
            {this.state.count}
          </h2>

          <div className="flex justify-center gap-3">

            <button
              onClick={this.increase}
              className="bg-gray-700 text-white px-5 py-2 rounded"
            >
              +
            </button>

            <button
              onClick={this.decrease}
              className="bg-gray-700 text-white px-5 py-2 rounded"
            >
              -
            </button>

            <button
              onClick={this.reset}
              className="bg-gray-700 text-white px-5 py-2 rounded"
            >
              Reset
            </button>

          </div>

        </div>

      </div>
    );
  }
}

export default App;