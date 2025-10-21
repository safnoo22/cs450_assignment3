import React, { Component } from "react";
import "./App.css";
import * as d3 from "d3"

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {wordFrequency:[]};
  }
  componentDidMount() {
    this.renderChart();
  }

  componentDidUpdate() {
    this.renderChart();
  }

  getWordFrequency = (text) => {
    const stopWords = new Set(["the", "and", "a", "an", "in", "on", "at", "for", "with", "about", "as", "by", "to", "of", "from", "that", "which", "who", "whom", "this", "these", "those", "it", "its", "they", "their", "them", "we", "our", "ours", "you", "your", "yours", "he", "him", "his", "she", "her", "hers", "it", "its", "we", "us", "our", "ours", "they", "them", "theirs", "I", "me", "my", "myself", "you", "your", "yourself", "yourselves", "was", "were", "is", "am", "are", "be", "been", "being", "have", "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "as", "if", "each", "how", "which", "who", "whom", "what", "this", "these", "those", "that", "with", "without", "through", "over", "under", "above", "below", "between", "among", "during", "before", "after", "until", "while", "of", "for", "on", "off", "out", "in", "into", "by", "about", "against", "with", "amongst", "throughout", "despite", "towards", "upon", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "doesn't", "didn't", "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't", "shouldn't", "mustn't", "needn't", "daren't", "hasn't", "haven't", "hadn't"]);
    const words = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=_`~()]/g, "").replace(/\s{2,}/g, " ").split(" ");
    const filteredWords = words.filter(word => !stopWords.has(word));
    return Object.entries(filteredWords.reduce((freq, word) => {
      freq[word] = (freq[word] || 0) + 1;
      return freq;
    }, {}));
  }

  renderChart() {
    let data = this.state.wordFrequency.sort((a,b)=>b[1]-a[1]).slice(0,5);
    let svg = d3.select(".svg_parent");
    let w = 800, h = 200;
    svg.attr("width", w).attr("height", h);

    let fontScale = d3.scaleLinear()
        .domain([0, d3.max(data, d=>d[1])])
        .range([10, 45]);

    let xScale = d3.scaleLinear()
        .domain([0, data.length])
        .range([20, w - 60]);

    let yMid = h/2;
    let words = svg.selectAll("text").data(data, d => d[0]);

    // remove old words
    words.exit()
        .transition().duration(400)
        .style("opacity", 0)
        .remove();

    // update existing ones
    words.transition()
        .duration(900)
        .attr("x", (d,i)=>xScale(i))
        .attr("y", yMid + (Math.random() * 20 - 10)) 
        .style("font-size", d=>fontScale(d[1]) + "px")
        .style("opacity",1);

    // add new ones
    words.enter()
        .append("text")
        .attr("x", (d,i)=>xScale(i))
        .attr("y", yMid)
        .style("fill","black")
        .style("opacity",0)
        .style("font-size","1px")
        .text(d=>d[0])
        .transition()
        .duration(1000)
        .style("opacity",1)
        .style("font-size", d=>fontScale(d[1]) + "px")
        .style("font-family","Times New Roman");
  }


  render() {
    return (
      <div className="parent">
        <div className="child1" style={{width: 1000 }}>
        <textarea type="text" id="input_field" style={{ height: 150, width: 1000 }}/>
          <button type="submit" value="Generate Matrix" style={{ marginTop: 10, height: 40, width: 1000 }} onClick={() => {
                var input_data = document.getElementById("input_field").value
                this.setState({wordFrequency:this.getWordFrequency(input_data)})
              }}
            > Generate WordCloud</button>
        </div>
        <div className="child2"><svg className="svg_parent"></svg></div>
      </div>
    );
  }
}

export default App;