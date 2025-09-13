const ToDoData = (props) => {
  console.log(">>> Check props: ", props);
  return (
    <table className="table table-bordered w-50 mt-5 rounded">
      <thead></thead>
      <tbody>
        <tr className="align-middle border-bottom">
          <td className="p-2">{JSON.stringify(props.todo[0].name)}</td>
          <td className="text-end p-2">
            <button type="button" className="btn btn-danger me-2">
              <i className="bi bi-pencil-square"></i>
            </button>
            <button type="button" className="btn btn-warning">
              <i className="bi bi-trash"></i>
            </button>
          </td>
        </tr>
        <tr className="align-middle border-bottom">
          <td className="p-2">{JSON.stringify(props.todo[1].name)}</td>
          <td className="text-end p-2">
            <button type="button" className="btn btn-danger me-2">
              <i className="bi bi-pencil-square"></i>
            </button>
            <button type="button" className="btn btn-warning">
              <i className="bi bi-trash"></i>
            </button>
          </td>
        </tr>
        <tr>
          <td>{JSON.stringify(props.todo)}</td>
        </tr>
      </tbody>
    </table>
  );
};

export default ToDoData;
