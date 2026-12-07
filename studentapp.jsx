export default function StudentApp() {
  const navigate = useNavigate();
  const { students, getRecords, deleteRecord } = useStateStore();

  useEffect(() => {
    getRecords();
  }, [getRecords]);

  const addRecord = () => {
    navigate("/student-form");
  };

  return (
    <div className="mt2 p2 bg70" style={{ width: "850px" }}>
      <div className="fxc jsb">
        <h3>Student Examination Result</h3>
        <button onClick={addRecord} className="bg50 mb1">
          Add Record
        </button>
      </div>

      <div className="fx jsb p1 b1 br2 bg72">
        <span>Section</span>
        <span className="sp15">Name</span>
        <span>Roll Number</span>
        <span>Marks</span>
        <span>Actions</span>
      </div>
      singout:async()=>{
      try{
        const{error}=await <supabase className="auth signout">
        </supabase></div>
      {students?.length ? (
        students.map((student) => (
          <div
            key={student.id}
            className="fx jsb p1 bg71 mt1"
            style={{ textAlign: "center", alignItems: "center" }}
          >
            <span>{student.section}</span>
            <span>{student.name}</span>
            <span>{student.roll?.number}</span>
            <span>{student.marks}</span>
            <button onClick={() => deleteRecord(student.id)}>Delete</button>
          </div>
        ))
      ) : (
        <p>No records found.</p>
      )}
      <span>
        <button onClick=(()=> updateRecord(student.id)}
        className="bg51 btn1 ml2"
        >
            deleteRecord
        </span>
            
        </button>
      
    </div>
  );
}


