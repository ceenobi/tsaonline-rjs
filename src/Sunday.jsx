//we receive data passed from parent to child component via the parameter scope, we can also destructure the data directly by wrapping it in a curly bracket
const Sunday = ({ myStyle }) => {
  return <h1 style={myStyle}>Sunday</h1>;
};

export default Sunday;

//rfc
//rafce