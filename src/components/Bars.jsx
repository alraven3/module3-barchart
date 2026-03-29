import * as d3 from "d3";

const width = 600;
const height = 600;
const margin = { top: 20, right: 20, bottom: 30, left: 120 };

export const Bars = ({data}) => {
    //sorting the data from largest count to lowest count
    const sortedData = [...data].sort((a, b) => b.count - a.count);
    //set up the inner area
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;
    //scales
    const infections = sortedData.map(d => d.name);
    const maxCount = d3.max(sortedData, d=>d.count);
    const yScale = d3.scaleBand()
        .domain(infections)
        .range([0, innerHeight])
        .padding(.5);
    const xScale = d3.scaleLinear()
        .domain([0, maxCount])
        .range([0, innerWidth]);
    //rendering the svg bars
    return (
        // the div is just used to center the bars horizontally on the page
        <div style={{width:"100%"}}> 
            <svg width={width} height={height}>
                {data.map ((d,i) => {
                    return(
                    <g key={i}>
                        <rect 
                            x={0}
                            y={yScale(d.name)}
                            width={xScale(d.count)}
                            height={yScale.bandwidth()*1.2} //making the bars a little bit thicker
                            fill="#076fa2"
                        />
                        {d.count > 7 ? ( //since the labels within bars start not working when the count is 7 or greater, we split the labels's <text> elements in two to put the remaining ones outside of the bar and in blue rather than white 
                            <text
                                x={xScale(0) + 7}
                                y={yScale(d.name) + yScale.bandwidth() / 2} //this computes the vertical position of the center of the bar, to put the label there
                                textAnchor="start"
                                dominantBaseline="middle" //making the center of the letters stick to that y position, otherwise it would be the bottom of the letters which makes the labels too high (sticking with the top of each bar)
                                fontSize={12}
                                fill="white"
                            >{d.name}
                            </text>
                        ) : (
                            <text
                            x={xScale(d.count) + 7} //here instead of a fixed x, we compute it based on the width of the bar, i.e. the count
                            y={yScale(d.name) + yScale.bandwidth() / 2} //this computes the vertical position of the center of the bar, to put the label there
                            textAnchor="start"
                            dominantBaseline="middle" //making the center of the letters stick to that y position, otherwise it would be the bottom of the letters which makes the labels too high (sticking with the top of each bar)
                            fontSize={12}
                            fill="#076fa2"
                            >{d.name}
                            </text>
                        )}
                    </g>
                    )
                })}
            </svg>
        </div>
    );
}