import { PenLine, Trash2 } from "lucide-react";
import "./TVRow.css";
import PropTypes from "prop-types";

const pStyle = {
  margin: '0px 0px 0px 1px',
  fontSize: '11px'
}
function TVRow({ data, onEdit, onDelete }) {
  return (
    <div className="tv-container">
      {data.map((item, index) => (
        <div className="tv-item" key={index}>
          <div className="screen-content">
            <div className="content">
              <div style={{ display: 'flex' }}>
                <div style={{
                  width: '60px',
                  height: '45px',
                  border: '1px solid red'
                }}>Image</div>
                <div>
                  <p style={pStyle}> Screen Type: {item.screenType}</p>
                  <p style={pStyle}> Language: {item.language}</p>
                  <p style={pStyle}> Refresh Rate: {item.refreshRate}</p>
                </div>
              </div>


              <p style={pStyle}> Font Size: {item.fontSize}</p>
              <p style={pStyle}> Display Latest News: {item.displayLatestNews}</p>
              <p style={pStyle}> Display Thumbnails: {item.displayThumbnails}</p>
              <p style={pStyle}> Allowed IP: {item.allowedIP}</p>
            </div>
            <div className="bar">
              <div className="flex">
                <p className="center-text">{item.name}</p>
                <div className="icons">
                  <PenLine
                    color="black"
                    size={16}
                    onClick={() => {
                      onEdit()
                    }}
                  />
                  <Trash2
                    color="black"
                    size={16}
                    onClick={() => {
                      onDelete()
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}


TVRow.propTypes = {
  data: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TVRow;
